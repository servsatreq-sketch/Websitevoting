
import { Website } from './types';

const BASE_REMOTE_URL = "https://u-i-x.com/portfolio";

export const RAW_DATA = [
  { id: '001', name: "Aeromold", description: "Precision aerospace engineering components.", folder: "001-Aeromold", thumb: "images/photo-8d09d6bf1f5b.avif" },
  { id: '002', name: "Bridgepath", description: "Strategic operational gap consulting.", folder: "002-Bridgepath", thumb: "images/photo-0f1eb336e744.avif" },
  { id: '003', name: "CivicGrid", description: "Transparent community infrastructure.", folder: "003-CivicGrid", thumb: "images/photo-ec8567e678b8.avif"  },
  { id: '004', name: "Codepath", description: "Modern developer education resources.", folder: "004-Codepath", thumb: "images/photo-e54631fa704b.avif" },
  { id: '005', name: "Form-N-Frame", description: "Artistic framing for galleries.", folder: "005-FormNFrame", thumb: "images/photo-3f682c90f6dd.avif" },
  { id: '006', name: "Freshroute", description: "Farm-to-table dining logistics.", folder: "006-Freshroute", thumb: "images/photo-b30119c4eef5.avif" },
  { id: '007', name: "LuxeFurniture", description: "Handcrafted minimalist home pieces.", folder: "007-LuxeFurniture", thumb: "images/photo-3f682c90f6dd.avif" },
  { id: '008', name: "HarborLegal", description: "Maritime corporate legal experts.", folder: "008-HarborLegal", thumb: "images/photo-d5beab4ba774.avif" },
  { id: '009', name: "Gridspring", description: "Urban renewable energy solutions.", folder: "009-Gridspring", thumb: "images/photo-911c20cf7a21.avif" },
  { id: '010', name: "EliteCatering", description: "Elegant corporate culinary events.", folder: "010-EliteCatering", thumb: "images/asset-7672ae7bdc82.avif" },
  { id: '011', name: "Terracarry", description: "Heavy-duty gear for explorers.", folder: "011-Terracarry", thumb: "images/photo-fba45ee919da.avif" },
  { id: '012', name: "BioSurgery", description: "Specialized clinical medical services.", folder: "012-BioSurgery", thumb: "images/photo-3d9a17f0f40b.avif" },
  { id: '013', name: "Heliogrid", description: "Smart solar monitoring distribution.", folder: "013-Heliogrid", thumb: "images/photo-f90f88a3343a.avif" },
  { id: '014', name: "PropView", description: "Luxury virtual property listings.", folder: "014-PropView", thumb: "images/photo-52273a64e7e9.avif" },
  { id: '015', name: "Northline", description: "Small-batch origin coffee roastery.", folder: "015-Northline", thumb: "images/photo-6c0897dbe79e.avif" },
  { id: '016', name: "NovaHelix", description: "Biotech genetic longevity research.", folder: "016-NovaHelix", thumb: "images/photo-10fd0103942f.avif" },
  { id: '017', name: "Rootedbits", description: "Sustainable green software hosting.", folder: "017-Rootedbits", thumb: "images/photo-968d7a65ecb4.avif" },
  { id: '018', name: "NoctraGear", description: "Tactical night-vision equipment.", folder: "018-NoctraGear", thumb: "images/photo-5483716f0545.avif" },
  { id: '019', name: "Skylayer", description: "Bespoke private aviation services.", folder: "019-Skylayer", thumb: "images/photo-41d8153b9f17.avif" },
  { id: '020', name: "Strataforge", description: "Extreme environment manufacturing.", folder: "020-Strataforge", thumb: "images/photo-45e37bcc2bf1.avif" },
  { id: '021', name: "LumenBank", description: "Wealth management for digital assets.", folder: "021-LumenBank", thumb: "images/lumenbank.jpg" },
  { id: '022', name: "Stratos", description: "Atmospheric climate research models.", folder: "022-Stratos", thumb: "images/photo-6990382ceee1.avif" },
  { id: '023', name: "Summitbuild", description: "High-altitude construction masters.", folder: "023-Summitbuild", thumb: "images/photo-6722217b327d.avif" },
  { id: '024', name: "Urbannest", description: "Curated digital nomad apartments.", folder: "024-Urbannest", thumb: "images/photo-dc91b47f902a.avif" },
  { id: '025', name: "Cargoflow", description: "International freight and customs.", folder: "025-Cargoflow", thumb: "images/asset-beb03e7485a3.avif" },
  { id: '026', name: "EmberBakery", description: "Wood-fired artisanal pastries.", folder: "026-EmberBakery", thumb: "images/asset-21661a7f76ef.avif" },
  { id: '027', name: "FocusLoop", description: "Deep work productivity platform.", folder: "027-FocusLoop", thumb: "images/asset-0fc06b387424.avif" },
  { id: '028', name: "Circuitcore", description: "Custom PCB prototyping services.", folder: "028-Circuitcore", thumb: "images/photo-fb1c2a831d17.avif" },
  { id: '029', name: "InfraRed", description: "Thermal imaging building efficiency.", folder: "029-InfraRed", thumb: "images/asset-eba0dd83af52.avif" },
  { id: '030', name: "LineaForme", description: "Architectural lighting and design.", folder: "030-LineaForme", thumb: "images/asset-55edfe57cef8.avif" },
  { id: '031', name: "MontekTech", description: "Enterprise IT and cybersecurity.", folder: "031-MontekTech", thumb: "assets/images/gallery/2.jpg" },
  { id: '032', name: "ArdentDesign", description: "Bold branding and digital strategy.", folder: "032-ArdentDesign", thumb: "images/haris-illahi-V89PqZteK-k-unsplash.jpg" },
  { id: '033', name: "Novamat", description: "Next-gen material science research.", folder: "033-Novamat", thumb: "images/asset-41d8153b9f17.avif" },
];

export const LANDING_PAGES: Website[] = RAW_DATA.map(site => ({
  ...site,
  url: `${BASE_REMOTE_URL}/${site.folder}/index.html`,
  thumbnail: `${BASE_REMOTE_URL}/${site.folder}/${(site as any).thumb}`
}));
