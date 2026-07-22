declare module "shpjs" {
  function shp(
    input:
      | string
      | ArrayBuffer
      | { shp: ArrayBuffer; dbf?: ArrayBuffer; prj?: ArrayBuffer },
  ): Promise<GeoJSON.FeatureCollection | GeoJSON.FeatureCollection[]>;

  export default shp;
}
