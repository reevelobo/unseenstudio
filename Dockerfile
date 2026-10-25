# ---- front end: the three.js single-page app --------------------------------------------------------------------
FROM node:22-slim AS front
WORKDIR /repo
COPY three-app/package.json three-app/package-lock.json three-app/
RUN cd three-app && npm ci
COPY three-app three-app
# vite serves models, textures, fonts and decoders from the theme's asset folder as its public directory
COPY src/Unseen.Web/wwwroot/wp-content/themes/unseen/resources/assets src/Unseen.Web/wwwroot/wp-content/themes/unseen/resources/assets
RUN cd three-app && npm run build

# ---- back end: ASP.NET Core ------------------------------------------------------------------------------------
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY src/Unseen.Web/Unseen.Web.csproj Unseen.Web/
RUN dotnet restore Unseen.Web/Unseen.Web.csproj
COPY src/Unseen.Web/ Unseen.Web/
RUN dotnet publish Unseen.Web/Unseen.Web.csproj -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
# the built app (index.html, its scripts, and the assets it loads from the site root) merges into wwwroot
COPY --from=front /repo/three-app/dist/ ./wwwroot/
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "Unseen.Web.dll"]
