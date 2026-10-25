declare module "troika-three-text" {
  import { BufferGeometry, Material, Mesh, Box3 } from "three";

  export class GlyphsGeometry extends BufferGeometry {
    boundingBox: Box3;
  }

  /** An SDF text mesh; set the fields, then call sync() to lay it out in the font worker. */
  export class Text extends Mesh<GlyphsGeometry, Material> {
    text: string;
    font: string | null;
    fontSize: number;
    color: number | string | null;
    anchorX: number | string;
    anchorY: number | string;
    letterSpacing: number;
    lineHeight: number | string;
    maxWidth: number;
    textAlign: "left" | "right" | "center" | "justify";
    sdfGlyphSize: number;
    fillOpacity: number;
    curveRadius: number;
    whiteSpace: string;
    overflowWrap: string;
    textIndent: number;
    glyphGeometryDetail: number;
    gpuAccelerateSDF: boolean;
    depthOffset: number;
    textRenderInfo: {
      glyphBounds: Float32Array;
      glyphIndices: Uint16Array;
      blockBounds: [number, number, number, number];
      visibleBounds: [number, number, number, number];
      sdfTexture: unknown;
    } | null;
    sync(callback?: () => void): void;
    dispose(): void;
  }
}
