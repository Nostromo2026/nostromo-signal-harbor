import poster from "@/assets/datacenter-detailed.webp.asset.json";
import detail from "@/assets/server-detail.jpg.asset.json";
import infrastructure from "@/assets/service-it-infrastructure.webp.asset.json";
import network from "@/assets/service-network-solutions.webp.asset.json";
import cybersecurity from "@/assets/service-cybersecurity.webp.asset.json";
import gpu from "@/assets/service-ai-gpu.webp.asset.json";
import dataCenters from "@/assets/service-data-centers.webp.asset.json";
import cloud from "@/assets/service-cloud-virtualization.webp.asset.json";
import support from "@/assets/service-it-support.webp.asset.json";
import { assetUrl } from "./asset-url";
export const servicePhotos: Record<string, string> = {
  "it-infrastructure": assetUrl(infrastructure.url),
  "network-solutions": assetUrl(network.url),
  cybersecurity: assetUrl(cybersecurity.url),
  "ai-gpu": assetUrl(gpu.url),
  "data-centers": assetUrl(dataCenters.url),
  "cloud-virtualization": assetUrl(cloud.url),
  "it-support": assetUrl(support.url),
};
export const media = {
  poster: assetUrl(poster.url),
  details: [assetUrl(detail.url)],
};
