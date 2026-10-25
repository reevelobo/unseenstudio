import { LinearSRGBColorSpace, RepeatWrapping, TextureLoader, type CompressedTexture, type Texture, type WebGLRenderer } from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";

export interface TextureOptions {
  repeat?: boolean;
  flipY?: boolean;
  anisotropy?: number;
}

/** The shared asset loaders; every scene is handed this one object. */
export interface Loaders {
  gltf: (url: string) => Promise<GLTF>;
  ktx: (url: string) => Promise<CompressedTexture>;
  texture: (url: string, options?: TextureOptions) => Promise<Texture>;
}

export function createLoaders(renderer: WebGLRenderer): Loaders {
  const draco = new DRACOLoader().setDecoderPath("/draco-three/");
  const gltf = new GLTFLoader().setDRACOLoader(draco);
  const ktx2 = new KTX2Loader().setTranscoderPath("/basis-three/").detectSupport(renderer);
  const texture = new TextureLoader();

  return {
    gltf: (url: string) => gltf.loadAsync(url),
    // The baked textures hold final display colours, so they're sampled as-is (no sRGB decode).
    ktx: async (url: string) => {
      const t = await ktx2.loadAsync(url);
      t.colorSpace = LinearSRGBColorSpace;
      return t;
    },
    texture: async (url: string, { repeat = false, flipY = true, anisotropy = 1 }: TextureOptions = {}) => {
      const t = await texture.loadAsync(url);
      t.flipY = flipY;
      t.anisotropy = anisotropy;
      t.colorSpace = LinearSRGBColorSpace;
      if (repeat) t.wrapS = t.wrapT = RepeatWrapping;
      return t;
    },
  };
}
