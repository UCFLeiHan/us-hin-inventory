const states = [
  ["AL", "Alabama", "TARCOG regional HIN; Gadsden; Fairhope; Heart of Alabama SAP", "Yes", "Partial", "Yes", "Multiple Alabama SS4A/Safety Action Plan materials identify HINs. TARCOG and local plans provide methodology/report evidence; direct GIS varies."],
  ["AK", "Alaska", "Anchorage Vision Zero / High Injury Network or high-crash network", "Partial", "Not found", "Yes", "Anchorage has official Vision Zero reports and consultant documentation references HIN/high-crash-network analysis. Processed GIS not confirmed."],
  ["AZ", "Arizona", "Northern Arizona / NACOG / MetroPlan Flagstaff RTSP HIN-related safety network", "Partial", "Partial", "Yes", "Northern Arizona public RTSP pages and dashboards are confirmed. Phoenix ArcGIS items surfaced but were not added until an official report/source page is confirmed."],
  ["AR", "Arkansas", "Northwest Arkansas Regional Vision Zero HIN", "Partial", "Partial", "Yes", "NWA Vision Zero plan page, StoryMap, and HIN feedback dashboard are confirmed."],
  ["CA", "California", "San Francisco, Los Angeles, San Jose/other city or regional networks", "Yes", "Yes", "Yes", "One of the strongest states for public methodology. SF publishes methodology and maps; LA publishes HIN GIS; multiple city/county examples publish dashboards, reports, or GIS."],
  ["CO", "Colorado", "Denver HIN; Denver Regional Council of Governments regional safety/Vision Zero work", "Partial", "Yes", "Yes", "Denver HIN public ArcGIS item exists; DRCOG has regional Vision Zero material. Method detail varies by jurisdiction."],
  ["CT", "Connecticut", "Naugatuck Valley COG NVision Zero HIN; SECOG Southeastern Connecticut HIN", "Yes", "Partial", "Yes", "NVCOG draft action plan documents HIN development; SECOG publishes regional comprehensive safety action plan/HIN materials and an interactive HIN map."],
  ["DE", "Delaware", "Dover/Kent County MPO Safety Action Plan HIN; New Castle County / WILMAPCO Safe Streets", "Yes", "Partial", "Yes", "Kent County Safety Action Plan and StoryMap identify a High Injury Network; WILMAPCO publishes a New Castle County Safe Streets page and plan. Direct processed GIS download is not yet confirmed."],
  ["FL", "Florida", "MetroPlan Orlando regional HIN; Orange County Top 25 HIN corridors; Tampa; Hillsborough/Plan Hillsborough; Miami-Dade; Jacksonville; Forward Pinellas; Sarasota/Manatee; Palm Beach TPA; River to Sea TPO; Broward; Space Coast TPO", "Yes", "Yes", "Yes", "Very active, but methods are not uniform. MetroPlan uses sliding-window EPDO-style scoring; Orange then ranks subset corridors with CPF. Several regions provide ArcGIS layers/dashboards; others provide PDF maps."],
  ["GA", "Georgia", "Atlanta Regional Commission Regional HIN", "Yes", "Yes", "Yes", "ARC Regional Safety Strategy page, report PDF, and public GIS layer are confirmed."],
  ["HI", "Hawaii", "O‘ahu Vision Zero Action Plan HIN", "Yes", "Not found", "Yes", "Honolulu Complete Streets/Vision Zero page and O‘ahu Vision Zero Action Plan materials identify intersections and roadway segments in the High Injury Network. Processed GIS not confirmed."],
  ["ID", "Idaho", "COMPASS / Treasure Valley Regional Safety Action Plan HIN", "Yes", "Partial", "Yes", "COMPASS publishes the Regional Safety Action Plan, technical memoranda, and an interactive High Injury Network dashboard for Ada and Canyon Counties. Direct processed GIS download is not yet confirmed."],
  ["IL", "Illinois", "Illinois DOT VRU HIN; Tri-County Regional Planning Commission; Cook County", "Yes", "Partial", "Yes", "IDOT VRU Safety Assessment documents statewide VRU HIN; dashboard access confirmed. Tri-County and Cook County publish local/regional safety plan materials."],
  ["IN", "Indiana", "Indianapolis HIN and High Risk Network", "Partial", "Partial", "Yes", "Indianapolis public Vision Zero page and StoryMap are confirmed; downloadable processed GIS not confirmed."],
  ["IA", "Iowa", "Des Moines High Injury Network", "Yes", "Partial", "Yes", "Des Moines public HIN/crash maps page and descriptive crash analysis are confirmed."],
  ["KS", "Kansas", "Kansas DOT VRU HIN", "Yes", "Partial", "Yes", "KDOT VRU technical report and dashboard/StoryMap are confirmed; direct processed GIS download still partial."],
  ["KY", "Kentucky", "Louisville Metro HIN; Lexington-area Vision Zero work", "Yes", "Yes", "Yes", "Louisville has a public LOJIC GIS layer and a public HIN methodology PDF."],
  ["LA", "Louisiana", "New Orleans HIN analysis", "Yes", "Not confirmed", "Yes", "New Orleans publishes an official Safe Streets for All page and final Safety Action Plan PDF. Processed GIS layer was not confirmed."],
  ["ME", "Maine", "KACTS Regional Safety Action Plan HIN", "Yes", "Not found", "No", "KACTS Regional Safety Action Plan identifies High-Injury Network methodology. Direct GIS availability was not confirmed."],
  ["MD", "Maryland", "Montgomery County HIN; Prince George's County HIN; HEPMPO/Hagerstown regional HIN", "Yes", "Partial", "Yes", "Montgomery and Prince George's publish HIN materials; HEPMPO includes HIN/safety data repository maps."],
  ["MA", "Massachusetts", "Boston Region MPO HIN methodology; Cambridge/Salem/CMRPC/Merrimack Valley or regional HIN dashboards surfaced", "Yes", "Partial", "Yes", "Boston Region MPO publishes an HIN methodology appendix. Multiple regional/city dashboard items surfaced; some are priority networks rather than HIN by name."],
  ["MI", "Michigan", "SEMCOG High Injury Network", "Yes", "Yes", "Yes", "SEMCOG safety plan, HIN dashboard, and hosted FeatureServer are confirmed."],
  ["MN", "Minnesota", "MnDOT VRU High Injury Network 2016-2021", "Yes", "Yes", "Yes", "MnDOT VRUSA page, HIN analysis/report links, dashboard, and ArcGIS map are confirmed. Statewide VRU emphasis, not all-mode HIN."],
  ["MS", "Mississippi", "Mississippi Gulf Coast Vision Zero; CMPDD/CHCRPA safety action plans", "Partial", "Not found", "Yes", "Mississippi Gulf Coast and regional SS4A pages reference HIN development; processed GIS not confirmed."],
  ["MO", "Missouri", "Kansas City High Injury Network", "Partial", "Partial", "Yes", "Kansas City HIN page, dashboard, and action plan are confirmed."],
  ["MT", "Montana", "No confirmed HIN case retained", "Not found", "Not found", "No", "Previously surfaced Billings and Montana VRU links were removed during manual review."],
  ["NE", "Nebraska", "Sidney Safety Action Plan HIN; other local SS4A HIN references", "Partial", "Not found", "Yes", "Sidney public plan and Nebraska local SS4A materials identify high-injury networks; direct processed GIS not confirmed."],
  ["NV", "Nevada", "Las Vegas HIN", "Partial", "Partial", "Yes", "Las Vegas StoryMap and action plan materials reference HIN; direct processed GIS needs confirmation."],
  ["NH", "New Hampshire", "No confirmed HIN case retained", "Not found", "Not found", "No", "Previously surfaced NHDOT VRU link was removed during manual review."],
  ["NJ", "New Jersey", "DVRPC New Jersey Regional High Injury Network; Trenton/Hudson items", "Yes", "Yes", "Yes", "DVRPC catalog and GIS item are confirmed; Hudson County appendix case was removed during manual review."],
  ["NM", "New Mexico", "NMDOT Vulnerable Road Users High Injury Network", "Yes", "Partial", "Yes", "NMDOT VRU assessment appendices and ArcGIS Experience are confirmed."],
  ["NY", "New York", "NYC Vision Zero Priority Corridors/Intersections/Areas; not always branded as HIN", "Yes", "Partial", "Yes", "NYC Vision Zero View publishes priority geographies. Method is public: corridors ranked by pedestrian KSI per mile and selected until cumulative KSI reached half of each borough's total. It is HIN-equivalent but uses priority terminology."],
  ["NC", "North Carolina", "Charlotte HIN; Greensboro Vision Zero", "Partial", "Yes", "Yes", "Charlotte HIN ArcGIS item confirmed; Greensboro action-plan page confirmed."],
  ["ND", "North Dakota", "Grand Forks-East Grand Forks MPO HIN", "Yes", "Partial", "Yes", "The Forks MPO plan and Appendix D HIN memo document the HIN; StoryMap provides public map context."],
  ["OH", "Ohio", "MORPC/Central Ohio HIN; Columbus; MVRPC HIN appendix", "Yes", "Partial", "Yes", "MORPC/Columbus dashboard and MVRPC methodology appendix are confirmed; GIS download varies by region."],
  ["OK", "Oklahoma", "Oklahoma City HIN", "Yes", "Partial", "Yes", "OKC Vision Zero Action Plan update and dashboard are confirmed; processed GIS layer surfaced but direct official download needs confirmation."],
  ["OR", "Oregon", "Oregon Metro High Injury Corridors; Tigard Safe Streets", "Partial", "Yes", "Yes", "Oregon Metro publishes High Injury Corridors data, StoryMap, and explorer tools; Tigard publishes Safe Streets Action Plan materials."],
  ["PA", "Pennsylvania", "Philadelphia HIN; Pittsburgh HIN", "Yes", "Yes", "Yes", "Strong public GIS and dashboard examples. Philadelphia publishes Vision Zero report/dashboard and HIN data; Pittsburgh publishes Vision Zero hub, dashboard, and ArcGIS HIN data."],
  ["RI", "Rhode Island", "Rhode Island statewide SS4A HIN; Newport/Coventry municipal HINs", "Yes", "Partial", "Yes", "Statewide and municipal SS4A materials identify High-Injury Networks. RIPTA hosts the statewide Safe Streets site; direct processed GIS download is not confirmed."],
  ["SC", "South Carolina", "Lexington County HIN; Moncks Corner SAP; Columbia SAP; CHCRPA SAP", "Partial", "Partial", "Yes", "Lexington County and Moncks Corner publish safety action plan pages/reports; Columbia and CHCRPA SS4A pages confirm safety action planning/HIN development."],
  ["SD", "South Dakota", "Rapid City HIN; Spearfish/Sturgis HIN", "Yes", "Partial", "Yes", "Rapid City, Spearfish, and Sturgis public materials identify High Injury Networks. Direct GIS download varies."],
  ["TN", "Tennessee", "Nashville HIN; Memphis/New regional items not confirmed", "Partial", "Partial", "Yes", "Nashville official HIN page, dashboard, and Vision Zero action plan are confirmed; processed downloadable GIS was not confirmed."],
  ["TX", "Texas", "Austin, Houston, Harris County, Dallas", "Yes", "Yes", "Yes", "Austin, Houston, Harris County, and Dallas public HIN pages/maps are confirmed. Methods vary locally; several direct ArcGIS item candidates were removed during manual review."],
  ["UT", "Utah", "Mountainland Association of Governments HIN; Cache MPO; corridor study HINs", "Partial", "Partial", "Yes", "MAG publishes SS4A project materials, a report link, dashboard, and FeatureServer; method detail varies by MPO plan."],
  ["VT", "Vermont", "Chittenden County Regional Safety Action Plan HIN", "Yes", "Not found", "Yes", "CCRPC official project page and draft safety action plan document HIN methodology; processed GIS not confirmed."],
  ["VA", "Virginia", "Arlington HIN; Richmond HIN; VDOT/TJPDC regional work", "Yes", "Partial", "Yes", "Arlington has public methodology, report, dashboard, and open data; Richmond has official Vision Zero materials and dashboard. PlanRVA standalone case was removed during manual review."],
  ["WA", "Washington", "Seattle Vision Zero HIN Score; PSRC Regional HIN", "Yes", "Yes", "Yes", "Seattle publishes official Vision Zero material, an action-plan PDF, and HIN GIS/map resources. PSRC regional safety plan includes regional HIN materials and dashboard."],
  ["WV", "West Virginia", "WV statewide VRU HIN; HEPMPO/Hagerstown regional HIN", "Yes", "Partial", "Yes", "WV VRU Assessment includes HIN analysis; HEPMPO and Hagerstown materials identify HIN maps/projects. Direct processed GIS varies."],
  ["WI", "Wisconsin", "Madison Vision Zero HIN", "Yes", "Yes", "Yes", "Madison explains HIN methodology and has a public ArcGIS project/map item."],
  ["WY", "Wyoming", "Cheyenne MPO HIN; Teton County HIN; Crook County HIN", "Yes", "Partial", "Yes", "Cheyenne Safe Streets page links draft plan, HIN map, and dashboard; Teton and Crook County SS4A materials include HIN."],
  ["DC", "District of Columbia", "DC High Injury Network; DC HIN methodology hub/page", "Yes", "Yes", "Yes", "Strong public example: Open Data DC HIN layer and public methodology/dashboard."]
].map(([code, name, examples, method, gis, dashboard, notes]) => ({
  code,
  name,
  examples,
  method,
  gis,
  dashboard,
  notes
}));

const resources = [
  { state: "CA", place: "San Francisco", type: "Method + maps", method: "Yes", gis: "Yes", lat: 37.7749, lon: -122.4194, url: "https://www.visionzerosf.org/maps-data/", note: "Publishes HIN web maps and methodology links." },
  { state: "CA", place: "San Francisco 2022 Methodology", type: "Report", method: "Yes", gis: "No", lat: 37.7749, lon: -122.4194, url: "https://www.visionzerosf.org/wp-content/uploads/2023/03/2022_Vision_Zero_Network_Update_Methodology.pdf", note: "Detailed HIN update methodology PDF." },
  { state: "CO", place: "Denver", type: "Official Website", method: "Partial", gis: "Yes", lat: 39.7392, lon: -104.9903, url: "https://www.denvergov.org/Government/Citywide-Programs-and-Initiatives/Vision-Zero", note: "City Vision Zero page; public HIN map item surfaced separately." },
  { state: "CO", place: "Denver", type: "Report / Method", method: "Yes", gis: "No", lat: 39.7392, lon: -104.9903, url: "https://www.denvergov.org/files/assets/public/v/5/vision-zero/documents/denver-vision-zero-action-plan.pdf", note: "Denver Vision Zero Action Plan PDF added from manual review." },
  { state: "CO", place: "Denver", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.7392, lon: -104.9903, url: "https://opendata-geospatialdenver.hub.arcgis.com/datasets/high-injury-network-1/explore?location=39.725968%2C-104.913121%2C11", note: "Denver High Injury Network GIS/open data page added from manual review." },
  { state: "FL", place: "MetroPlan Orlando", type: "Website / Monitoring", method: "Yes", gis: "No", lat: 28.5383, lon: -81.3792, url: "https://metroplanorlando.gov/safety/monitoring-and-progress/", note: "Regional HIN; sliding-window EPDO-style method was documented in plan material." },
  { state: "FL", place: "MetroPlan Orlando", type: "Report / Method", method: "Yes", gis: "No", lat: 28.5383, lon: -81.3792, url: "https://metroplanorlando.gov/wp-content/uploads/Task_Force_Meeting_2_Agenda_September_2023_with_Attachments.pdf", note: "MetroPlan task force agenda attachment documenting regional HIN methodology; added from manual review." },
  { state: "FL", place: "MetroPlan HIN Dashboard", type: "Dashboard", method: "Partial", gis: "Yes", lat: 28.5383, lon: -81.3792, url: "https://metroplan.maps.arcgis.com/apps/dashboards/7796ac634d714baab9f84793e09edc73", note: "Interactive regional HIN dashboard." },
  { state: "FL", place: "MetroPlan HIN REST Layer", type: "GIS REST", method: "No", gis: "Yes", lat: 28.5383, lon: -81.3792, url: "https://services3.arcgis.com/0gEhw9JctymdZD3f/arcgis/rest/services/Individual_HIN_Web_Layer_2024_06_07/FeatureServer/0", note: "Queryable FeatureServer layer." },
  { state: "FL", place: "Tampa", type: "Report / Method", method: "Yes", gis: "No", lat: 27.9506, lon: -82.4572, url: "https://visionzeronetwork.org/wp-content/uploads/2023/04/Tampa_Vision_Zero_Action_Plan_2021.pdf", note: "Vision Zero Action Plan explains Tampa's HIN approach." },
  { state: "FL", place: "Tampa", type: "Website / Dashboard", method: "Partial", gis: "No", lat: 27.9506, lon: -82.4572, url: "https://www.tampa.gov/visionzero/action-plan", note: "City action-plan page for Tampa Vision Zero." },
  { state: "FL", place: "Tampa", type: "GIS", method: "Partial", gis: "Yes", lat: 27.9506, lon: -82.4572, url: "https://city-tampa.opendata.arcgis.com/datasets/tampa%3A%3Ahigh-injury-network/about", note: "Open data HIN layer." },
  { state: "FL", place: "Hillsborough County / Plan Hillsborough", type: "Official Website", method: "Partial", gis: "No", lat: 27.9904, lon: -82.3018, url: "https://planhillsborough.org/vision-zero/", note: "Official Plan Hillsborough Vision Zero page added from manual review." },
  { state: "FL", place: "Hillsborough County / Plan Hillsborough", type: "Report / Method", method: "Partial", gis: "No", lat: 27.9904, lon: -82.3018, url: "https://planhillsborough.org/wp-content/uploads/2023/06/SpeedManagementPlan.pdf", note: "Plan Hillsborough speed management plan report added from manual review." },
  { state: "FL", place: "Miami-Dade", type: "Report / Method", method: "Yes", gis: "No", lat: 25.7617, lon: -80.1918, url: "https://www.miamidade.gov/transit/library/2024-vision-zero-action-plan.pdf", note: "2024 Vision Zero Action Plan identifies Miami-Dade County's High-Injury Network." },
  { state: "FL", place: "Miami-Dade", type: "Dashboard/GIS", method: "Partial", gis: "Yes", lat: 25.7617, lon: -80.1918, url: "https://visionzeromdc.miamidade.gov/", note: "Vision Zero hub with HIN and equity emphasis." },
  { state: "FL", place: "Miami-Dade HIN layer", type: "GIS", method: "Partial", gis: "Yes", lat: 25.7617, lon: -80.1918, url: "https://visionzeromdc.miamidade.gov/datasets/high-injury-network-feature-layer/about", note: "HIN feature layer page." },
  { state: "FL", place: "Jacksonville", type: "Official Website", method: "Partial", gis: "Partial", lat: 30.3322, lon: -81.6557, url: "https://www.jacksonville.gov/departments/planning-department/transportation-planning/ped-bike-planning/vision-zero-action-plan-%28vzap%29", note: "Local/state HIN map links and plan appendices." },
  { state: "FL", place: "Jacksonville", type: "Report / Method", method: "Yes", gis: "No", lat: 30.3322, lon: -81.6557, url: "https://www.jacksonville.gov/getmedia/7dc65afe-cd8c-4ca0-a55b-bc4c61691831/2025-07-22-City-of-Jacksonville-FINAL-Vision-Zero-Action-Plan-Reduced.pdf", note: "Jacksonville final Vision Zero Action Plan PDF added from manual review." },
  { state: "FL", place: "Forward Pinellas", type: "Report / Method", method: "Yes", gis: "No", lat: 27.9659, lon: -82.8001, url: "https://forwardpinellas.org/safestreets/wp-content/uploads/2026/07/HIN_Methodology_Memo_2026.pdf", note: "Forward Pinellas HIN methodology memo added from manual review." },
  { state: "FL", place: "Forward Pinellas", type: "Method + map", method: "Yes", gis: "Partial", lat: 27.9659, lon: -82.8001, url: "https://forwardpinellas.org/safestreets/the-action-plan/", note: "Updated HIN and interactive map." },
  { state: "FL", place: "Forward Pinellas", type: "Dashboard", method: "Partial", gis: "Partial", lat: 27.9659, lon: -82.8001, url: "https://www.arcgis.com/apps/dashboards/fe4fac1d8d0f43d4aee557368426e6fd", note: "Forward Pinellas High Injury Network dashboard with 2025 HIN and intersection information." },
  { state: "FL", place: "Sarasota/Manatee MPO", type: "Official Website", method: "Partial", gis: "Partial", lat: 27.3364, lon: -82.5307, url: "https://www.mympo.org/destination-zero/safety-action-plan", note: "Official Sarasota-Manatee MPO Destination Zero Safety Action Plan page." },
  { state: "FL", place: "Sarasota/Manatee MPO", type: "Dashboard", method: "Partial", gis: "Partial", lat: 27.3364, lon: -82.5307, url: "https://www.mympo.org/destination-zero/safety-data", note: "Safety data dashboard page with HIN map/GeoHub." },
  { state: "FL", place: "Sarasota/Manatee MPO", type: "Report / Method", method: "Partial", gis: "No", lat: 27.3364, lon: -82.5307, url: "https://www.mympo.org/images/LRTP/Sarasota-Manatee%20MPO%202050%20Long%20Range%20Transportation%20Plan%20-%20Chapter%202.pdf", note: "Sarasota-Manatee MPO LRTP Chapter 2 PDF added from manual review." },
  { state: "FL", place: "Sarasota/Manatee MPO", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 27.3364, lon: -82.5307, url: "https://smmpo-gis-geohub-saramanampo.hub.arcgis.com/maps/21fc1ec04cff4229a4cae756bcfb3f79/explore?location=27.311456%2C-82.421210%2C11", note: "Sarasota-Manatee MPO GIS/open data page added from manual review." },
  { state: "FL", place: "Palm Beach TPA", type: "Report", method: "Partial", gis: "No", lat: 26.7153, lon: -80.0534, url: "https://palmbeachmpo.org/wp-content/uploads/2025/07/2025-TPA-VZAP-Update.pdf", note: "VZAP update with HIN statistics." },
  { state: "FL", place: "Palm Beach TPA", type: "Official Website", method: "Partial", gis: "Partial", lat: 26.7153, lon: -80.0534, url: "https://www.palmbeachcountysafetyactionplan.com/", note: "Palm Beach County Safety Action Plan official website added from manual review." },
  { state: "FL", place: "Palm Beach TPA", type: "Dashboard", method: "Partial", gis: "Partial", lat: 26.7153, lon: -80.0534, url: "https://storymaps.arcgis.com/stories/f59e39f1c2b64aa7857ffa1b6aad161d", note: "Palm Beach County Safety Action Plan StoryMap/dashboard added from manual review." },
  { state: "FL", place: "Palm Beach TPA", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 26.7153, lon: -80.0534, url: "https://www.arcgis.com/apps/mapviewer/index.html?layerId=0&layers=555d1e749462406c8ea3e518ad90c870", note: "Palm Beach HIN GIS map viewer added from manual review." },
  { state: "FL", place: "River to Sea TPO", type: "StoryMap/maps", method: "Partial", gis: "Partial", lat: 29.2108, lon: -81.0228, url: "https://www.r2ctpo.org/public-involvement/vision-zero/", note: "Vision Zero page with HIN links for Flagler/East/West Volusia." },
  { state: "FL", place: "River to Sea TPO", type: "Report / Method", method: "Partial", gis: "No", lat: 29.2108, lon: -81.0228, url: "https://www.r2ctpo.org/wp-content/uploads/Vision-Zero-Action-Plan-Appendix-Adopted-06-25-25.pdf", note: "River to Sea TPO Vision Zero appendix PDF added from manual review." },
  { state: "FL", place: "River to Sea TPO", type: "Dashboard", method: "Partial", gis: "Partial", lat: 29.2108, lon: -81.0228, url: "https://storymaps.arcgis.com/stories/8fc23a2078ad4bef9f6c997279114dd6", note: "River to Sea TPO Vision Zero StoryMap/dashboard added from manual review." },
  { state: "FL", place: "Broward Safety Action Plan", type: "Dashboard", method: "Partial", gis: "Partial", lat: 26.1901, lon: -80.3659, url: "https://broward-safety-action-plan-browardmpo.hub.arcgis.com/pages/the-action-plan", note: "Safety action plan hub with HIN discussion." },
  { state: "FL", place: "Space Coast TPO", type: "Official Website", method: "Partial", gis: "Partial", lat: 28.0836, lon: -80.6081, url: "https://www.spacecoasttpo.com/what-we-do/planning/vision-zero/where-crashes-happen", note: "Official Space Coast TPO Vision Zero page with crash/HIN prioritization material." },
  { state: "FL", place: "Space Coast TPO", type: "Report / Method", method: "Partial", gis: "No", lat: 28.0836, lon: -80.6081, url: "https://www.spacecoasttpo.com/home/showpublisheddocument/694/637600971763400000", note: "Space Coast TPO Vision Zero PDF/report link added from manual review." },
  { state: "FL", place: "Space Coast TPO", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 28.0836, lon: -80.6081, url: "https://sctpo.maps.arcgis.com/apps/mapviewer/index.html?webmap=fc70546b9d664970a57f405c919f548e", note: "Space Coast TPO HIN GIS map viewer added from manual review." },
  { state: "KY", place: "Louisville HIN Methodology", type: "Method", method: "Yes", gis: "Partial", lat: 38.2527, lon: -85.7585, url: "https://louisvilleky.gov/sites/default/files/2024-01/high-injury-network_methodology_vzl_jan_2024.pdf", note: "Public methodology PDF." },
  { state: "LA", place: "New Orleans", type: "Official Website", method: "Partial", gis: "No", lat: 29.9511, lon: -90.0715, url: "https://nola.gov/next/sustainability/transportation/safe-streets-for-all/", note: "Official New Orleans Safe Streets for All page added from manual review." },
  { state: "LA", place: "New Orleans", type: "Report / Method", method: "Yes", gis: "No", lat: 29.9511, lon: -90.0715, url: "https://nola.gov/nola/media/DPW/Projects/2026_03_27_New-Orleans-SAP_FINAL_email-(1).pdf", note: "New Orleans final Safety Action Plan PDF replaced earlier PAC excerpt per manual review." },
  { state: "MA", place: "Boston Region MPO", type: "Official Website", method: "Partial", gis: "Partial", lat: 42.3601, lon: -71.0589, url: "https://www.ctps.org/visionzero", note: "Official Boston Region MPO Vision Zero page added from manual review." },
  { state: "MA", place: "Boston Region MPO", type: "Report / Method", method: "Yes", gis: "No", lat: 42.3601, lon: -71.0589, url: "https://www.ctps.org/data/pdf/plans/VisionZero/VisionZero-2026/2026-03-05%20Vision%20Zero%20Appendix%20C.pdf", note: "Boston Region MPO Vision Zero Appendix C HIN methodology PDF added from manual review." },
  { state: "MA", place: "Boston Region MPO", type: "Dashboard", method: "Partial", gis: "Partial", lat: 42.3601, lon: -71.0589, url: "https://experience.arcgis.com/experience/d733561d1f434135b03a772acc0906e1", note: "Boston Region MPO Vision Zero/HIN dashboard added from manual review." },
  { state: "MI", place: "SEMCOG", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 42.3314, lon: -83.0458, url: "https://www.arcgis.com/apps/mapviewer/index.html?url=https://gis.semcog.org/server/rest/services/Hosted/High_Injury_Network/FeatureServer&source=sd", note: "SEMCOG HIN map viewer URL replaced the raw FeatureServer per manual review." },
  { state: "NY", place: "New York City", type: "Dashboard/method", method: "Yes", gis: "Partial", lat: 40.7128, lon: -74.006, url: "https://vzv.nyc/", note: "Vision Zero priority corridors, intersections, and areas; HIN-equivalent terminology." },
  { state: "NY", place: "New York City", type: "Report / Method", method: "Yes", gis: "Partial", lat: 40.7128, lon: -74.006, url: "https://data.cityofnewyork.us/Transportation/Vision-Zero-Base-Report/ph7v-u5f3/about_data", note: "NYC Vision Zero Base Report open data page added from manual review." },
  { state: "OK", place: "Oklahoma City", type: "GIS", method: "Partial", gis: "Yes", lat: 35.4676, lon: -97.5164, url: "https://services5.arcgis.com/2mOVdIcRtNH2JsSF/arcgis/rest/services/OKC_High_Injury_Network/FeatureServer", note: "Public HIN FeatureServer." },
  { state: "OR", place: "Tigard", type: "Official Website", method: "Partial", gis: "Partial", lat: 45.4312, lon: -122.7715, url: "https://www.tigard-or.gov/your-government/departments/community-development/transportation-safe-streets-for-tigard/safe-streets-action-plan", note: "Official Tigard Safe Streets Action Plan page added from manual review." },
  { state: "OR", place: "Tigard", type: "Report / Method", method: "Partial", gis: "No", lat: 45.4312, lon: -122.7715, url: "https://www.tigard-or.gov/home/showdocument?id=6125&t=638980420818678327", note: "Tigard Safe Streets Action Plan report added from manual review." },
  { state: "PA", place: "Philadelphia", type: "GIS", method: "Yes", gis: "Yes", lat: 39.9526, lon: -75.1652, url: "https://opendataphilly.org/datasets/vision-zero-high-injury-network/", note: "Open dataset derived from spatial analysis of PennDOT crash data." },
  { state: "PA", place: "Philadelphia", type: "Official Website", method: "Partial", gis: "Yes", lat: 39.9526, lon: -75.1652, url: "https://visionzerophl.com/", note: "Official Philadelphia Vision Zero site; HIN used to guide projects and investment." },
  { state: "PA", place: "Philadelphia", type: "Dashboard", method: "Partial", gis: "Yes", lat: 39.9526, lon: -75.1652, url: "https://experience.arcgis.com/experience/6c04c5c74f3746468b68dcd19a848362", note: "Philadelphia Vision Zero dashboard added from manual review." },
  { state: "PA", place: "Philadelphia", type: "Report / Method", method: "Yes", gis: "No", lat: 39.9526, lon: -75.1652, url: "https://visionzerophl.com/wp-content/uploads/2025/11/VZ-Action-Plan-2025-30_for-web.pdf", note: "Philadelphia Vision Zero Action Plan 2025-2030 report added from manual review." },
  { state: "TN", place: "Nashville", type: "Dashboard", method: "Partial", gis: "Partial", lat: 36.1627, lon: -86.7816, url: "https://experience.arcgis.com/experience/74363e0dbb3e43138bc7d451a90817ef/page/High-Injury-Network", note: "Dashboard shows HIN and mode-specific HINs." },
  { state: "TN", place: "Nashville", type: "Report / Method", method: "Partial", gis: "No", lat: 36.1627, lon: -86.7816, url: "https://www.nashville.gov/sites/default/files/2022-08/NashvilleVZ_ActionPlan_FINAL_Resolution.pdf?ct=1661973337", note: "Nashville Vision Zero Action Plan report added from manual review." },
  { state: "TX", place: "Austin", type: "Dashboard/map", method: "Partial", gis: "Partial", lat: 30.2672, lon: -97.7431, url: "https://www.austintexas.gov/transportation-public-works/programs/vision-zero", note: "City Vision Zero page links HIN map and viewer." },
  { state: "TX", place: "Austin", type: "Dashboard", method: "Partial", gis: "Partial", lat: 30.2672, lon: -97.7431, url: "https://austin.maps.arcgis.com/apps/instant/sidebar/index.html?appid=0af9834f3e1443d88ab784e2d9146442", note: "Austin interactive HIN dashboard URL replaced from manual review." },
  { state: "TX", place: "Austin", type: "Report / Method", method: "Partial", gis: "No", lat: 30.2672, lon: -97.7431, url: "https://austin.widen.net/s/dmjlf7rwjj/austin-strategic-mobility-plan", note: "Austin Strategic Mobility Plan report link added from manual review." },
  { state: "TX", place: "Houston", type: "Dashboard/GIS", method: "Partial", gis: "Yes", lat: 29.7604, lon: -95.3698, url: "https://www.houstontx.gov/visionzero/", note: "City Vision Zero page links HIN ArcGIS map." },
  { state: "TX", place: "Houston", type: "Dashboard", method: "Partial", gis: "Partial", lat: 29.7604, lon: -95.3698, url: "https://experience.arcgis.com/experience/7920464eca694b1f95a1fe13aa7be454/page/Page", note: "Houston Vision Zero dashboard added from manual review." },
  { state: "TX", place: "Houston", type: "Report / Method", method: "Yes", gis: "No", lat: 29.7604, lon: -95.3698, url: "https://houstontx.gov/visionzero/pdf/VZAP_Final%20Report.pdf", note: "Houston Vision Zero Action Plan final report added from manual review." },
  { state: "UT", place: "Mountainland Association of Governments", type: "Report / Method", method: "Partial", gis: "No", lat: 40.2338, lon: -111.6585, url: "https://drive.google.com/file/d/1UmQG2rNRWHUblxc7K-tspH-2Uyx04N1f/view", note: "MAG safety action plan/report link added from manual review." },
  { state: "UT", place: "Mountainland Association of Governments", type: "Dashboard", method: "Partial", gis: "Partial", lat: 40.2338, lon: -111.6585, url: "https://www.arcgis.com/apps/dashboards/827dcd048dd746509ed0bebd40fc6d11", note: "MAG HIN dashboard added from manual review." },
  { state: "WA", place: "Seattle", type: "Official Website", method: "Partial", gis: "Yes", lat: 47.6062, lon: -122.3321, url: "https://www.seattle.gov/transportation/projects-and-programs/safety-first/vision-zero", note: "Official Seattle Vision Zero page added from manual review." },
  { state: "WA", place: "Seattle", type: "Report / Method", method: "Yes", gis: "No", lat: 47.6062, lon: -122.3321, url: "https://www.seattle.gov/documents/Departments/SDOT/VisionZero/VZ_Action_Plan.pdf", note: "Seattle Vision Zero Action Plan PDF added from manual review." },
  { state: "WA", place: "Seattle", type: "GIS", method: "Partial", gis: "Yes", lat: 47.6062, lon: -122.3321, url: "https://catalog.data.gov/dataset/vision-zero-high-injury-network-score", note: "Data.gov record for SDOT HIN score." },
  { state: "DC", place: "District of Columbia", type: "Open data", method: "Yes", gis: "Yes", lat: 38.9072, lon: -77.0369, url: "https://opendata.dc.gov/datasets/high-injury-network-1/about", note: "Open Data DC HIN layer." },
  { state: "DC", place: "Vision Zero DC", type: "Dashboard/method", method: "Partial", gis: "Yes", lat: 38.9072, lon: -77.0369, url: "https://visionzero.dc.gov/pages/overview", note: "Vision Zero overview and HIN context." },
  { state: "DC", place: "District of Columbia", type: "Report / Method", method: "Yes", gis: "No", lat: 38.9072, lon: -77.0369, url: "https://visionzero.dc.gov/pages/2022-update", note: "DC Vision Zero 2022 Update report/method page added from manual review; used instead of the temporary signed PDF URL from notes." },

  { state: "AZ", place: "NACOG / Northern Arizona", type: "Report / Method", method: "Partial", gis: "No", lat: 35.1983, lon: -111.6513, url: "https://nacog.org/regional-transportation-safety-plan/", note: "Regional Transportation Safety Plan page for northern Arizona safety analysis and high-risk locations." },
  { state: "AZ", place: "NACOG / Northern Arizona", type: "Report / Method", method: "Partial", gis: "No", lat: 35.1983, lon: -111.6513, url: "https://nacog.org/wp-content/uploads/2025/08/NACOG-RTSP-Appendix-Upadted-August-2025.pdf", note: "NACOG RTSP appendix PDF added from manual review." },
  { state: "AZ", place: "MetroPlan Flagstaff", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 35.1983, lon: -111.6513, url: "https://www.metroplanflg.org/safetyplan/rtsp2024", note: "MetroPlan Flagstaff RTSP page with regional safety plan materials." },
  { state: "AZ", place: "MetroPlan Flagstaff", type: "Report / Method", method: "Partial", gis: "No", lat: 35.1983, lon: -111.6513, url: "https://bba6f96e-9e6e-4976-b683-bda6783426d8.filesusr.com/ugd/ef2502_e01d03ca1d514124bf9bbd1bd5bbfb4d.pdf", note: "MetroPlan Flagstaff RTSP PDF added from manual review." },
  { state: "AR", place: "Northwest Arkansas Regional Planning Commission", type: "Report / Method", method: "Partial", gis: "Partial", lat: 36.3729, lon: -94.2088, url: "https://www.nwarpc.org/transportation/vision-zero-plan/", note: "NWA Vision Zero Comprehensive Safety Action Plan page." },
  { state: "AR", place: "Northwest Arkansas Regional Planning Commission", type: "Website / Dashboard", method: "No", gis: "Partial", lat: 36.3729, lon: -94.2088, url: "https://tooledesign.maps.arcgis.com/apps/instant/sidebar/index.html?appid=af36bbd5e8dc4bbb96d63095642bee07", note: "Interactive NWA Vision Zero HIN map/dashboard identified during manual review." },
  { state: "GA", place: "Atlanta Regional Commission", type: "Official Website", method: "Partial", gis: "Partial", lat: 33.749, lon: -84.388, url: "https://atlantaregional.org/what-we-do/transportation-planning/regional-safety-strategy/", note: "Official ARC Regional Safety Strategy page." },
  { state: "GA", place: "Atlanta Regional Commission", type: "Report / Method", method: "Yes", gis: "No", lat: 33.749, lon: -84.388, url: "https://cdn.atlantaregional.org/wp-content/uploads/arc-regional-safety-strategy-9-may-23.pdf", note: "ARC Regional Safety Strategy report PDF added from manual review." },
  { state: "IL", place: "Illinois DOT VRU HIN", type: "Report / Method", method: "Yes", gis: "Partial", lat: 39.7817, lon: -89.6501, url: "https://idot.illinois.gov/content/dam/soi/en/web/idot/documents/transportation-system/manuals-guides-and-handbooks/safety/il-dot-vru-2023-11142023-final-spreads.pdf", note: "IDOT VRU Safety Assessment developed a high-injury network and systemic safety analysis." },
  { state: "IL", place: "Illinois DOT VRU HIN", type: "Official Website", method: "Partial", gis: "Partial", lat: 39.7817, lon: -89.6501, url: "https://idot.illinois.gov/programs-and-projects/safety-programs/highway-safety/strategic-highway-safety-plan.html", note: "Official IDOT Strategic Highway Safety Plan page added from manual review." },
  { state: "IL", place: "Illinois DOT VRU HIN", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 39.7817, lon: -89.6501, url: "https://experience.arcgis.com/experience/aae015c0f183478b86bd2522b767ddb4", note: "Illinois Vulnerable Road Users ArcGIS dashboard." },
  { state: "IL", place: "Tri-County Regional Planning Commission", type: "Official Website", method: "Partial", gis: "Partial", lat: 40.6936, lon: -89.589, url: "https://www.tcrpc-pa.org/2050rtp-safety", note: "Official Tri-County RTP safety page added from manual review." },
  { state: "IL", place: "Tri-County Regional Planning Commission", type: "Report / Method", method: "Yes", gis: "No", lat: 40.6936, lon: -89.589, url: "https://www.tcrpc-pa.org/_files/ugd/1c086c_7497ebc2bad949b5b4871f6ae725dc0e.pdf", note: "Tri-County safety/HIN report PDF added from manual review." },
  { state: "IL", place: "Tri-County Regional Planning Commission", type: "Dashboard", method: "Partial", gis: "Partial", lat: 40.6936, lon: -89.589, url: "https://experience.arcgis.com/experience/5c0c09ac56b2428888e771e21b865728#widget_146=active_datasource_id:281b92817b384cea88da1a18f662c195,center:-8579252.680926047%2C4917442.227170281%2C102100,scale:577790.5542885,rotation:0,viewpoint:%7B%22rotation%22%3A0%2C%22scale%22%3A577790.5542885%2C%22targetGeometry%22%3A%7B%22spatialReference%22%3A%7B%22latestWkid%22%3A3857%2C%22wkid%22%3A102100%7D%2C%22x%22%3A-8579252.680926047%2C%22y%22%3A4917442.227170281%7D%7D,layer_visibility:%7B%22widget_146-281b92817b384cea88da1a18f662c195%22%3A%7B%22widget_146-281b92817b384cea88da1a18f662c195-b25df5a39c1a442da51d15a84fd33bcb%22%3Afalse%2C%22widget_146-281b92817b384cea88da1a18f662c195-21bbabb235754ceba6dce13635c74fb6%22%3Atrue%7D%7D", note: "Tri-County HIN dashboard added from manual review." },
  { state: "IN", place: "Indianapolis", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 39.7684, lon: -86.1581, url: "https://www.indy.gov/topic/vision-zero", note: "Indianapolis Vision Zero page links HIN heatmap and High Risk Network." },
  { state: "IN", place: "Indianapolis", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 39.7684, lon: -86.1581, url: "https://storymaps.arcgis.com/stories/80605eb91fec4650851f6b2515b8849d", note: "Vision Zero data maps describe HIN crash analysis using 2019-2023 fatal/incapacitating crashes." },
  { state: "IN", place: "Indianapolis", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.7684, lon: -86.1581, url: "https://www.arcgis.com/home/item.html?id=deb8b046887047f193e202a6eb308494", note: "Indianapolis High Injury Network 2026 public Feature Service for HIN roadway segments." },
  { state: "IN", place: "Indianapolis", type: "Report / Method", method: "Yes", gis: "No", lat: 39.7684, lon: -86.1581, url: "https://d16db69sqbolil.cloudfront.net/mpo-website/downloads/SS4A/IMPO-Safe-Streets-and-Roads-for-All-Safety-Action-Plan.pdf", note: "Indianapolis MPO SS4A Safety Action Plan PDF added from manual review." },
  { state: "KS", place: "Kansas DOT VRU HIN", type: "Report / Method", method: "Yes", gis: "Partial", lat: 39.0473, lon: -95.6752, url: "https://bikewalkkc.org/wp-content/uploads/2024/01/Kansas-Vulnerable-Road-User-Safety-Assessment-Technical-Report-2023.pdf", note: "KDOT VRU Safety Assessment technical report documents HIN mileage and priority tiers." },
  { state: "KS", place: "Kansas DOT VRU HIN", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 39.0473, lon: -95.6752, url: "https://storymaps.arcgis.com/stories/d2f84d52c22b44d983c3907dcaf76f4b", note: "KDOT VRU Safety Assessment Tool StoryMap." },
  { state: "MI", place: "SEMCOG", type: "Report / Method", method: "Yes", gis: "No", lat: 42.3314, lon: -83.0458, url: "https://www.semcog.org/wp-content/uploads/2025/07/SafetyPlanFinal.pdf", note: "Southeast Michigan Transportation Safety Plan describes SEMCOG's HIN method." },
  { state: "MI", place: "SEMCOG", type: "Website / Dashboard", method: "Partial", gis: "Yes", lat: 42.3314, lon: -83.0458, url: "https://maps.semcog.org/highinjurynetwork/", note: "SEMCOG HIN dashboard and map." },
  { state: "MN", place: "Minnesota DOT VRU HIN", type: "Report / Method", method: "Yes", gis: "Partial", lat: 44.9537, lon: -93.09, url: "https://www.dot.state.mn.us/trafficeng/safety/vrusa.html", note: "MnDOT VRUSA page links the VRUSA report, appendices, and HIN analysis report." },
  { state: "MN", place: "Minnesota DOT VRU HIN", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 44.9537, lon: -93.09, url: "https://experience.arcgis.com/experience/5d9ae0a5b2e04c298a391ac718ccac92", note: "MnDOT VRUSA data dashboard." },
  { state: "MN", place: "Minnesota DOT VRU HIN", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 44.9537, lon: -93.09, url: "https://www.arcgis.com/home/item.html?id=e9ef1ebabc60474e9280a5e595d84068", note: "MnDOT HIN web map created for the VRUSA." },
  { state: "NM", place: "New Mexico DOT VRU HIN", type: "Report / Method", method: "Yes", gis: "Partial", lat: 35.687, lon: -105.9378, url: "https://newmexicodotshsp.com/wp-content/uploads/2023/11/NMDOT-VRU-Safety-AssessmentAppendices_20231106_Final-Submittal.pdf", note: "NMDOT VRU Safety Assessment appendices describe the statewide VRU high injury network." },
  { state: "NM", place: "New Mexico DOT VRU HIN", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 35.687, lon: -105.9378, url: "https://experience.arcgis.com/experience/629675caab04433aa6835221137cc8aa", note: "New Mexico VRU HIN and equity analysis ArcGIS Experience." },
  { state: "NM", place: "New Mexico DOT VRU HIN", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 35.687, lon: -105.9378, url: "https://newmexicodotshsp.com/", note: "NMDOT VRU / SHSP public page linking finalized VRU assessment." },
  { state: "OH", place: "MORPC / Central Ohio", type: "Report / Method", method: "Partial", gis: "Partial", lat: 39.9612, lon: -82.9988, url: "https://www.morpc.org/programs-services/transportation-safety/", note: "MORPC page describes the Central Ohio High Injury Network." },
  { state: "OH", place: "MORPC / Central Ohio", type: "Report / Method", method: "Partial", gis: "Partial", lat: 39.9612, lon: -82.9988, url: "https://www.morpc.org/wp-content/uploads/2023/02/Central-Ohio-Transportation-Safety-Plan-2019-web.pdf", note: "Central Ohio Transportation Safety Plan report added from manual review." },
  { state: "OH", place: "Columbus", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 39.9612, lon: -82.9988, url: "https://experience.arcgis.com/experience/30de8d3c67a7476a8761ac77f3f08809", note: "Columbus Vision Zero dashboard includes HIN corridors." },
  { state: "OH", place: "Columbus", type: "Official Website", method: "Partial", gis: "Partial", lat: 39.9612, lon: -82.9988, url: "https://safestreetscolumbus.com/", note: "Official Safe Streets Columbus website added from manual review." },
  { state: "OH", place: "Columbus", type: "Report / Method", method: "Partial", gis: "No", lat: 39.9612, lon: -82.9988, url: "https://www.columbus.gov/files/sharedassets/city/v/1/public-service/vision-zero/cols3368_visionzero_digital_v04a-ada_revised.pdf", note: "Columbus Vision Zero Action Plan report added from manual review." },
  { state: "OH", place: "Miami Valley Regional Planning Commission", type: "Report / Method", method: "Yes", gis: "No", lat: 39.7589, lon: -84.1916, url: "https://www.mvrpc.org/sites/default/files/appendix_b_high_injury_network_analysis.pdf", note: "MVRPC Appendix B documents HIN methodology and analysis." },
  { state: "OH", place: "Miami Valley Regional Planning Commission", type: "Official Website", method: "Yes", gis: "Partial", lat: 39.7589, lon: -84.1916, url: "https://www.mvrpc.org/transportation/safe-streets-all-action-plan", note: "Official MVRPC Safe Streets and Roads for All Action Plan page added from manual review." },
  { state: "OH", place: "Miami Valley Regional Planning Commission", type: "Dashboard", method: "Yes", gis: "Partial", lat: 39.7589, lon: -84.1916, url: "https://mvrpc.maps.arcgis.com/apps/instant/interactivelegend/index.html?appid=879606a60e8e43eb81cbed4a2b026b54", note: "MVRPC interactive HIN map/dashboard added from manual review." },
  { state: "OK", place: "Oklahoma City", type: "Report / Method", method: "Yes", gis: "Partial", lat: 35.4676, lon: -97.5164, url: "https://www.okc.gov/files/assets/city/v/1/planning/documents/bikewalkokc/vision-zero-action-plan-update_1_08-13-2025.pdf", note: "OKC Vision Zero Action Plan update includes HIN analysis and recommendations." },
  { state: "OK", place: "Oklahoma City", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 35.4676, lon: -97.5164, url: "https://experience.arcgis.com/experience/013b236e59ec40fab0c4b4e3ca42dbe2/page/High-Injury-Network", note: "OKC Vision Zero Action Plan dashboard HIN page added from manual review." },
  { state: "TX", place: "Dallas", type: "Report / Method", method: "Yes", gis: "Partial", lat: 32.7767, lon: -96.797, url: "https://dallascityhall.com/departments/transportation/Documents/FINAL-Vision%20Zero%20Action%20Plan%20%28high%20res%29.pdf", note: "Dallas Vision Zero Action Plan documents HIN use." },
  { state: "TX", place: "Dallas", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 32.7767, lon: -96.797, url: "https://dallascityhall.com/departments/transportation/Pages/visionzerodata.aspx", note: "Dallas Vision Zero data page links HIN map." },
  { state: "TX", place: "Dallas", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 32.7767, lon: -96.797, url: "https://www.arcgis.com/home/item.html?id=8af3a3b1fea14f7e87a18d457f0d91c0", note: "Dallas High Injury Network ArcGIS map item." },
  { state: "TX", place: "Harris County", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 29.7604, lon: -95.3698, url: "https://oce.harriscountytx.gov/Divisions/Community-Planning-Transportation/Planning-Programs/Vision-Zero", note: "Harris County Vision Zero County Transportation Plan page." },
  { state: "TX", place: "Harris County", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 29.7604, lon: -95.3698, url: "https://www.arcgis.com/apps/dashboards/cd46a4d03d984f9a92e26cee3ed09287", note: "Unincorporated Harris County Vision Zero dashboard notes HIN segments and GIS feature files." },
  { state: "TX", place: "Harris County", type: "Report / Method", method: "Partial", gis: "No", lat: 29.7604, lon: -95.3698, url: "https://oce.dnnstg.hctx.net/Portals/eng/Documents/Publications/Harris%20County_Vision_Zero_Action_Plan_Report_2022.pdf?ver=WJVhILvso4SUU43gBO2dzw%3d%3d", note: "Harris County Vision Zero Action Plan report added from manual review." },
  { state: "WA", place: "Puget Sound Regional Council", type: "Official Website", method: "Partial", gis: "Partial", lat: 47.6062, lon: -122.3321, url: "https://www.psrc.org/our-work/regional-safety-action-plan", note: "Official PSRC Regional Safety Action Plan page links to the regional High-Injury Network." },
  { state: "WA", place: "Puget Sound Regional Council", type: "Report / Method", method: "Yes", gis: "No", lat: 47.6062, lon: -122.3321, url: "https://www.psrc.org/media/9265", note: "PSRC Regional Safety Action Plan report added from manual review." },
  { state: "WA", place: "Puget Sound Regional Council", type: "Dashboard", method: "Partial", gis: "Partial", lat: 47.6062, lon: -122.3321, url: "https://www.psrc.org/depts/data/website_data/hin-map/hin_map_dashboard.html", note: "PSRC HIN map dashboard URL added from manual review." },
  { state: "VA", place: "Arlington County", type: "Report / Method", method: "Yes", gis: "Yes", lat: 38.8797, lon: -77.1068, url: "https://www.arlingtonva.us/Government/Programs/Transportation/Vision-Zero/About/High-Injury-Network", note: "Arlington explains HIN calculation methodology and links HIN maps/methodology PDFs." },
  { state: "VA", place: "Arlington County", type: "Report / Method", method: "Yes", gis: "No", lat: 38.8797, lon: -77.1068, url: "https://www.arlingtonva.us/files/sharedassets/public/v/2/transportation/documents/action-plan_revised_draft_v3.pdf", note: "Arlington Vision Zero action plan report added from manual review." },
  { state: "VA", place: "Arlington County", type: "Dashboard", method: "Partial", gis: "Partial", lat: 38.8797, lon: -77.1068, url: "https://experience.arcgis.com/experience/d8b9b1276cb64e6d8b5f9aa5f1b538a9/page/Initiatives?views=High-Injury-Network", note: "Arlington HIN dashboard added from manual review." },
  { state: "VA", place: "Arlington County", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 38.8797, lon: -77.1068, url: "https://gisdata-arlgis.opendata.arcgis.com/datasets/ArlGIS%3A%3Ahigh-injury-network-lines/about", note: "Arlington open data HIN lines dataset." },
  { state: "VA", place: "Richmond", type: "Official Website", method: "Partial", gis: "No", lat: 37.5407, lon: -77.436, url: "https://rva.gov/visionzero", note: "Official Richmond Vision Zero page links the action plan and public safety dashboards." },
  { state: "VA", place: "Richmond", type: "Report / Method", method: "Yes", gis: "No", lat: 37.5407, lon: -77.436, url: "https://rva.gov/sites/default/files/2021-05/VisionZero-RichmondActionPlan.pdf", note: "Richmond Vision Zero Action Plan identifies the High Injury Network and prioritizes investments on HIN streets." },
  { state: "VA", place: "Richmond", type: "Dashboard", method: "Partial", gis: "Partial", lat: 37.5407, lon: -77.436, url: "https://cor.maps.arcgis.com/apps/dashboards/e6097a6342f148ce912ba98e04551e70", note: "Richmond Vision Zero dashboard added from manual review." }
  ,
  { state: "CT", place: "Naugatuck Valley COG", type: "Report / Method", method: "Yes", gis: "No", lat: 41.5546, lon: -73.0438, url: "https://nvcogct.gov/wp-content/uploads/2026/01/NVision-Zero-DRAFT-Language.pdf", note: "Draft NVision Zero Action Plan documents HIN creation from serious-injury/fatal crash buffers." },
  { state: "CT", place: "Naugatuck Valley COG", type: "Official Website", method: "Partial", gis: "Partial", lat: 41.5546, lon: -73.0438, url: "https://nvision-zero-nvcog.hub.arcgis.com/", note: "NVision Zero official ArcGIS Hub site added from manual review." },
  { state: "CT", place: "Naugatuck Valley COG", type: "Dashboard", method: "Partial", gis: "Partial", lat: 41.5546, lon: -73.0438, url: "https://nvision-zero-nvcog.hub.arcgis.com/pages/crash-data", note: "NVision Zero crash data dashboard added from manual review." },
  { state: "IA", place: "Des Moines", type: "Official Website", method: "Partial", gis: "Partial", lat: 41.5868, lon: -93.625, url: "https://www.dsm.city/departments/engineering/traffic_transportation/high_injury_network.php", note: "Official Des Moines High Injury Network page." },
  { state: "IA", place: "Des Moines", type: "Report / Method", method: "Yes", gis: "No", lat: 41.5868, lon: -93.625, url: "https://dmampo.org/wp-content/uploads/2025/10/Comprehensive-Safety-Action-Plan.pdf", note: "Des Moines MPO Comprehensive Safety Action Plan PDF added from manual review." },
  { state: "IA", place: "Des Moines", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 41.5868, lon: -93.625, url: "https://www.maps.arcgis.com/apps/mapviewer/index.html?layers=45d8b54709c341f7819531fa2fcda4ed", note: "Des Moines HIN GIS/map viewer added from manual review." },
  { state: "MO", place: "Kansas City", type: "Report / Method", method: "Partial", gis: "Partial", lat: 39.0997, lon: -94.5786, url: "https://www.kcmo.gov/home/showpublisheddocument/14664/638755661221400000", note: "Kansas City Vision Zero report PDF added from manual review." },
  { state: "MO", place: "Kansas City", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 39.0997, lon: -94.5786, url: "https://www.kcmo.gov/city-hall/departments/public-works/vision-zero-mobility/high-injury-network", note: "Kansas City HIN page shows where fatal, serious, and minor injury crashes are occurring." },
  { state: "MO", place: "Kansas City", type: "Dashboard", method: "Partial", gis: "Partial", lat: 39.0997, lon: -94.5786, url: "https://reports.mysidewalk.com/febe9fb0fb", note: "Kansas City Vision Zero dashboard." },
  { state: "NV", place: "Las Vegas", type: "Report / Method", method: "Partial", gis: "Partial", lat: 36.1699, lon: -115.1398, url: "https://www.lasvegasnevada.gov/Residents/Parking-Transportation/Transportation-Engineering/VZ-Overview", note: "Las Vegas Vision Zero page links the action plan and identifies HIN-driven investment areas." },
  { state: "NV", place: "Las Vegas", type: "Report / Method", method: "Partial", gis: "No", lat: 36.1699, lon: -115.1398, url: "https://files.lasvegasnevada.gov/parking/visionzero/2026%20Vision%20Zero%20Action%20Plan%20Update/CLV-2026-Vision-Zero-Action-Plan-Update.pdf", note: "Las Vegas 2026 Vision Zero Action Plan Update PDF added from manual review." },
  { state: "NV", place: "Las Vegas", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 36.1699, lon: -115.1398, url: "https://storymaps.arcgis.com/stories/ead113dbe309465dbc43602381d0b298", note: "Las Vegas Vision Zero StoryMap reports that 11% of roadways account for 77% of severe and fatal crashes." },
  { state: "WI", place: "Madison", type: "Report / Method", method: "Yes", gis: "Partial", lat: 43.0731, lon: -89.4012, url: "https://www.cityofmadison.com/transportation/initiatives/vision-zero/vision-zero-projects", note: "Madison Vision Zero projects page explains HIN methodology and use for prioritization." },
  { state: "WI", place: "Madison", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 43.0731, lon: -89.4012, url: "https://www.arcgis.com/home/item.html?id=84864ef97aa444b3893cd8a7330eec42", note: "Madison Vision Zero related projects ArcGIS item includes HIN context." },
  { state: "CA", place: "Sonoma County", type: "Report / Method", method: "Yes", gis: "No", lat: 38.578, lon: -122.9888, url: "https://scta.ca.gov/wp-content/uploads/2022/03/Sonoma-Vision-Zero-Action-Plan_Final-1.pdf", note: "Sonoma Vision Zero Action Plan includes a county HIN." },
  { state: "CA", place: "Cupertino", type: "Official Website", method: "Partial", gis: "Partial", lat: 37.3229, lon: -122.0322, url: "https://www.cupertino.gov/Your-City/Departments/Public-Works/Transportation-Mobility/Transportation-Plans-Studies/Vision-Zero-Action-Plan-and-Collision-Dashboard", note: "Official Cupertino Vision Zero Action Plan and Collision Dashboard page; manually confirmed as website." },
  { state: "CA", place: "Cupertino", type: "Report / Method", method: "Partial", gis: "No", lat: 37.3229, lon: -122.0322, url: "https://www.cupertino.gov/Your-City/Departments/Public-Works/Transportation-Mobility/Transportation-Plans-Studies/Vision-Zero-Action-Plan-and-Collision-Dashboard#docaccess-2abc63e3317ec7b2bd9235b3a951fe17ffbbf5f08040a81153e041cd5cddd7ab", note: "Cupertino Vision Zero Action Plan report/document anchor added from manual review." },
  { state: "CA", place: "Cupertino", type: "Dashboard", method: "Partial", gis: "Partial", lat: 37.3229, lon: -122.0322, url: "https://cupertino.maps.arcgis.com/apps/dashboards/2ee51cf3d5554c3381e3a8112a5677ec", note: "Cupertino Vision Zero collision dashboard added from manual review." },
  { state: "NC", place: "Charlotte", type: "Report / Method", method: "Yes", gis: "No", lat: 35.2271, lon: -80.8431, url: "https://www.charlottenc.gov/files/sharedassets/city/v/1/city-government/departments/documents/vision-zero-action-plan.pdf", note: "Charlotte Vision Zero Action Plan PDF added from manual review." },
  { state: "NC", place: "Charlotte", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 35.2271, lon: -80.8431, url: "https://www.arcgis.com/home/item.html?id=1d08d922776141cca4701dac4b850afb", note: "Charlotte HIN ArcGIS item describes streets with serious injury and fatal crashes." },
  { state: "NC", place: "Greensboro", type: "Official Website", method: "Partial", gis: "No", lat: 36.0726, lon: -79.792, url: "https://www.greensboro-nc.gov/departments/transportation/safety-programs/vision-zero-greensboro", note: "Official Greensboro Vision Zero page." },
  { state: "NC", place: "Greensboro", type: "Report / Method", method: "Partial", gis: "No", lat: 36.0726, lon: -79.792, url: "https://user-kcmpnye.cld.bz/Vision-Zero-Greensboro-Two-Year-Action-Plan/13/", note: "Greensboro two-year Vision Zero Action Plan page added from manual review." }
  ,
  { state: "ID", place: "COMPASS / Treasure Valley", type: "Website / Dashboard", method: "Yes", gis: "Partial", lat: 43.615, lon: -116.2023, url: "https://compassidaho.org/safety/", note: "COMPASS Regional Safety Action Plan page lists the full plan, technical memoranda, and an interactive regional High Injury Network map." },
  { state: "ID", place: "COMPASS / Treasure Valley", type: "Report / Method", method: "Yes", gis: "No", lat: 43.615, lon: -116.2023, url: "https://compassidaho.org/wp-content/uploads/RSAPTechnicalMemorandum3_RSAPExistingSafetyConditions.pdf", note: "Technical Memorandum 3 documents existing safety conditions and the data-driven HIN/risk analysis." },
  { state: "ID", place: "COMPASS / Treasure Valley", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 43.615, lon: -116.2023, url: "https://www.arcgis.com/apps/dashboards/aa2067339363456a9fcec94b0d9875fd", note: "COMPASS Regional Safety Action Plan dashboard allows users to select HIN or complete network segments and junctions." },
  ,
  { state: "DE", place: "Dover/Kent County MPO", type: "Report / Method", method: "Yes", gis: "No", lat: 39.1582, lon: -75.5244, url: "https://doverkentmpo.delaware.gov/files/2025/06/Kent-County-Safety-Action-Plan-FINAL-June-2025.pdf", note: "Kent County Safety Action Plan includes a High Injury Network and EPDO-prioritized intersections/segments." },
  { state: "DE", place: "Dover/Kent County MPO", type: "Official Website", method: "Partial", gis: "Partial", lat: 39.1582, lon: -75.5244, url: "https://www.kittelson.com/work/kent-county-ss4a-safety-action-plan/", note: "Kent County SS4A project website added from manual review." },
  { state: "DE", place: "Dover/Kent County MPO", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 39.1582, lon: -75.5244, url: "https://storymaps.arcgis.com/stories/220339e971244c85bf33de30f48855c9", note: "Kent County Safety Action Plan StoryMap explains that the HIN is a prioritized set of corridors and intersections." },
  { state: "DE", place: "New Castle County / WILMAPCO", type: "Official Website", method: "Partial", gis: "No", lat: 39.7391, lon: -75.5398, url: "https://wilmapco.org/safestreets", note: "Official WILMAPCO Safe Streets New Castle County project page added from manual review." },
  { state: "DE", place: "New Castle County / WILMAPCO", type: "Report / Method", method: "Partial", gis: "No", lat: 39.7391, lon: -75.5398, url: "https://wilmapco.org/plans_and_reports/SS4A_NCC.pdf", note: "New Castle County SS4A plan is confirmed as a county safety action plan; HIN-specific processed GIS was not confirmed." }
  ,
  { state: "AK", place: "Anchorage", type: "Report / Method", method: "Partial", gis: "No", lat: 61.2181, lon: -149.9003, url: "https://www.muni.org/Departments/OCPD/Planning/AMATS/Policy_Committee/2025/082125/5C_High-Crash_Network_Map.pdf", note: "Anchorage/AMATS High-Crash Network Map PDF added from manual review." },
  { state: "AK", place: "Anchorage", type: "Report / Method", method: "Partial", gis: "No", lat: 61.2181, lon: -149.9003, url: "https://www.kittelson.com/work/anchorage-action-plan-and-implementation/", note: "Consultant project page states Anchorage roadways were analyzed to identify the high injury network based on safety performance." },
  { state: "HI", place: "O‘ahu / Honolulu", type: "Official Website", method: "Partial", gis: "No", lat: 21.3069, lon: -157.8583, url: "https://www.honolulu.gov/completestreets/vision-zero/", note: "Official Honolulu Complete Streets Vision Zero page added from manual review." },
  { state: "HI", place: "O‘ahu / Honolulu", type: "Report / Method", method: "Yes", gis: "No", lat: 21.3069, lon: -157.8583, url: "https://www.honolulu.gov/dts/wp-content/uploads/sites/45/2024/08/Oahu-Vision-Zero-Action-Plan.pdf", note: "O‘ahu Vision Zero Action Plan identifies 93 intersections and 56 roadway segments in the HIN." },
  { state: "HI", place: "O‘ahu MPO", type: "Report / Method", method: "Partial", gis: "No", lat: 21.3069, lon: -157.8583, url: "https://oahumpo.org/?wpfb_dl=3393", note: "O‘ahu MPO policy board material references HIN locations identified by the Vision Zero Action Plan." },
  { state: "HI", place: "O‘ahu MPO", type: "Report / Method", method: "Yes", gis: "No", lat: 21.3069, lon: -157.8583, url: "https://www.honolulu.gov/completestreets/wp-content/uploads/sites/37/2025/05/High-Injury-Locations-VZAP.pdf", note: "O‘ahu high-injury locations PDF added from manual review." },
  { state: "OR", place: "Oregon Metro / Portland Region", type: "Official Website", method: "Partial", gis: "Yes", lat: 45.5152, lon: -122.6784, url: "https://storymaps.arcgis.com/stories/18859986b0414ff3a7da57983b2fc14b", note: "Oregon Metro High Injury Corridors StoryMap for the Portland metropolitan region; corrected from the Maine Greater Portland/PACTS case." },
  { state: "OR", place: "Oregon Metro / Portland Region", type: "Report / Method", method: "Partial", gis: "Yes", lat: 45.5152, lon: -122.6784, url: "https://www.oregonmetro.gov/sites/default/files/2025-11/2018-regional-transportation-safety-strategy_final.pdf", note: "Oregon Metro regional transportation safety strategy report added from manual review." },
  { state: "OR", place: "Oregon Metro / Portland Region", type: "Dashboard", method: "Partial", gis: "Yes", lat: 45.5152, lon: -122.6784, url: "https://drcmetro.maps.arcgis.com/apps/instant/sidebar/index.html?appid=9d521ba9f32147c3ac029754db796aeb", note: "Oregon Metro High Injury Corridors explorer/dashboard for the Portland metropolitan region." },
  { state: "OR", place: "Oregon Metro / Portland Region", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 45.5152, lon: -122.6784, url: "https://services2.arcgis.com/McQ0OlIABe29rJJy/arcgis/rest/services/HIC/FeatureServer", note: "Oregon Metro HIC FeatureServer contains high injury corridor data for the metropolitan planning area, counties, and cities." },
  { state: "ME", place: "KACTS / Southern Maine", type: "Official Website", method: "Partial", gis: "No", lat: 43.3617, lon: -70.4775, url: "https://smpdc.org/kactssafetyactionplan", note: "Official KACTS Safety Action Plan page added from manual review." },
  { state: "ME", place: "KACTS / Southern Maine", type: "Report / Method", method: "Yes", gis: "No", lat: 43.3617, lon: -70.4775, url: "https://smpdc.org/vertical/Sites/%7B14E8B741-214C-42E2-BE74-5AA9EE0A3EFD%7D/uploads/KACTS_Regional_Safety_Action_Plan_-_Final_Report_%28September_2024%29.pdf", note: "KACTS Regional Safety Action Plan documents High-Injury Network severity weighting." },
  { state: "MS", place: "Mississippi Gulf Coast MPO", type: "Official Website", method: "Partial", gis: "No", lat: 30.3674, lon: -89.0928, url: "https://grpc.com/project/local-road-safety-plan/", note: "Official Gulf Regional Planning Commission local road safety plan page added from manual review." },
  { state: "MS", place: "Mississippi Gulf Coast MPO", type: "Report / Method", method: "Yes", gis: "No", lat: 30.3674, lon: -89.0928, url: "https://grpc.com/wp-content/uploads/2022/09/Vision-Zero-Action-Plan-MS-Gulf-Coast.pdf", note: "Mississippi Gulf Coast Vision Zero Action Plan includes an HIN highlighting roads with the highest injury crash concentrations." },
  { state: "MS", place: "Central Mississippi PDD", type: "Official Website", method: "Partial", gis: "No", lat: 32.2988, lon: -90.1848, url: "https://cmpdd.org/transportation/plans-studies/safety-action-plan/", note: "CMPDD Safety Action Plan page describes the regional strategy to reduce fatalities and serious injuries." },
  { state: "MS", place: "Central Mississippi PDD", type: "Report / Method", method: "Partial", gis: "No", lat: 32.2988, lon: -90.1848, url: "https://cmpdd.org/images/transportation/ss4a/2025/Safety_Action_Plan_Report.pdf", note: "CMPDD Safety Action Plan report PDF added from manual review." },
  { state: "MS", place: "CHCRPA", type: "Official Website", method: "Partial", gis: "No", lat: 34.3659, lon: -89.5186, url: "https://chcrpa.org/comprehensive-safety-action-plan/", note: "CHCRPA SS4A page states the plan will develop an MPO-area High Injury Network." },
  { state: "MS", place: "CHCRPA", type: "Report / Method", method: "Partial", gis: "No", lat: 34.3659, lon: -89.5186, url: "https://drive.google.com/drive/folders/1nygmdCRYqyHC9f769Wlu2EP3cQ5vtawt", note: "CHCRPA report folder added from manual review." },
  { state: "ND", place: "Grand Forks-East Grand Forks MPO", type: "Official Website", method: "Partial", gis: "Partial", lat: 47.9253, lon: -97.0329, url: "https://storymaps.arcgis.com/stories/e4650e0e7d6c4dfc8d1d89546776531f", note: "Official/storymap page added from manual review." },
  { state: "ND", place: "Grand Forks-East Grand Forks MPO", type: "Report / Method", method: "Yes", gis: "Partial", lat: 47.9253, lon: -97.0329, url: "https://clients.bolton-menk.com/wp-content/uploads/2025/07/FINAL_The-Forks-SS4A-Plan_071825_Without-Appendices-1.pdf", note: "The Forks MPO SS4A Safety Action Plan includes HIN development." },
  { state: "ND", place: "Grand Forks-East Grand Forks MPO", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 47.9253, lon: -97.0329, url: "https://storymaps.arcgis.com/stories/4721c592a6af49a2b5e2c43f33c81e66", note: "StoryMap describes the Grand Forks-East Grand Forks HIN and characteristics." },
  { state: "RI", place: "Rhode Island Statewide SS4A", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 41.824, lon: -71.4128, url: "https://storymaps.arcgis.com/stories/214208ea039942f987af10815383a818", note: "Rhode Island Safe Streets for All StoryMap includes High Injury Network tab/content." },
  { state: "RI", place: "Rhode Island Statewide SS4A", type: "Official Website", method: "Partial", gis: "Partial", lat: 41.824, lon: -71.4128, url: "https://www.ripta.com/safestreets", note: "Official Rhode Island Safe Streets site added from manual review." },
  { state: "RI", place: "Rhode Island Statewide SS4A", type: "Report / Method", method: "Yes", gis: "No", lat: 41.824, lon: -71.4128, url: "https://planning.ri.gov/sites/g/files/xkgbur826/files/2026-05/2.c%20Safe%20Streets%20and%20Roads%20for%20All%20Safety%20Action%20Plan.pdf", note: "Rhode Island statewide SS4A Safety Action Plan includes High-Injury Network material." },
  { state: "RI", place: "Newport", type: "Report / Method", method: "Yes", gis: "No", lat: 41.49, lon: -71.3128, url: "https://www.newportri.gov/CityOfNewport/media/City-Hall/Departments/Plan%20-%20Eco%20Dev/Newport_SAP_508_Compliant-6-25-25.pdf", note: "Newport SS4A Safety Action Plan includes a High-Injury Network." },
  { state: "SC", place: "Lexington County", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 34.0007, lon: -81.0348, url: "https://storymaps.arcgis.com/stories/e99fa098e91f4d8e8a45789e08c08121", note: "Lexington County StoryMap explicitly calls its safety focus network the High Injury Network." },
  { state: "SC", place: "Lexington County", type: "Official Website", method: "Partial", gis: "Partial", lat: 34.0007, lon: -81.0348, url: "https://lex-co.sc.gov/departments/public-works/Safe-Streets-For-All-Main", note: "Official Lexington County Safe Streets for All page added from manual review." },
  { state: "SC", place: "Lexington County", type: "Report / Method", method: "Partial", gis: "No", lat: 34.0007, lon: -81.0348, url: "https://lex-co.sc.gov/sites/lexco/files/Documents/Lexington%20County/Departments/Public%20Works/Lexington%20report%2011x17_04%2028%2026_FINAL.pdf", note: "Lexington County safety action plan report added from manual review." },
  { state: "SC", place: "Moncks Corner", type: "Website / Dashboard", method: "Partial", gis: "No", lat: 33.196, lon: -80.0131, url: "https://monckscornersc.gov/current-projects/safety-action-plan", note: "Moncks Corner Safety Action Plan page confirms SS4A safety action planning." },
  { state: "SC", place: "Moncks Corner", type: "Report / Method", method: "Partial", gis: "No", lat: 33.196, lon: -80.0131, url: "https://monckscornersc.gov/wp-content/uploads/2026/05/FINAL-Safety-Action-Plan-20260512.pdf", note: "Moncks Corner final Safety Action Plan report added from manual review." },
  { state: "SD", place: "Rapid City", type: "Report / Method", method: "Yes", gis: "No", lat: 44.0805, lon: -103.231, url: "https://rcsafestreets.com/documents/Final_RC_CSAP_20251202.pdf", note: "Rapid City Comprehensive Safety Action Plan maps the High-Injury Network for city streets." },
  { state: "SD", place: "Rapid City", type: "Official Website", method: "Yes", gis: "No", lat: 44.0805, lon: -103.231, url: "https://rcsafestreets.com/", note: "Official Rapid City Safe Streets website added from manual review." },
  { state: "CT", place: "SECOG / Southeastern Connecticut", type: "Official Website", method: "Yes", gis: "Partial", lat: 41.3557, lon: -72.0995, url: "https://secogct.gov/project/regional-comprehensive-safety-action-plan", note: "Official SECOG regional comprehensive safety action plan page added from manual review; corrected from the South Dakota Sioux Falls case." },
  { state: "CT", place: "SECOG / Southeastern Connecticut", type: "Report / Method", method: "Yes", gis: "No", lat: 41.3557, lon: -72.0995, url: "https://secogct.gov/wp-content/uploads/SECOG-Safety-Action-Plan-Final-April-2026.pdf", note: "SECOG Safety Action Plan final report added from manual review." },
  { state: "CT", place: "SECOG / Southeastern Connecticut", type: "Dashboard", method: "Yes", gis: "Partial", lat: 41.3557, lon: -72.0995, url: "https://experience.arcgis.com/experience/facc06f1a929408a9980d649bb08e6f7/page/Interactive-HIN-Map", note: "SECOG interactive HIN map dashboard added from manual review." },
  { state: "SD", place: "Sturgis", type: "Report / Method", method: "Yes", gis: "No", lat: 44.4097, lon: -103.5091, url: "https://www.sturgis-sd.gov/media/Departments/Public%20Works/sturgis-ss4a-20260710.pdf", note: "Sturgis SS4A Safety Action Plan includes a High Injury Network." },
  { state: "SD", place: "Spearfish", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 44.4908, lon: -103.8594, url: "https://storymaps.arcgis.com/stories/b4787d2990b4445dba2e634b2419f841", note: "Spearfish Safety Action Plan StoryMap includes High-Injury Network information." },
  { state: "SD", place: "Spearfish", type: "Official Website", method: "Partial", gis: "Partial", lat: 44.4908, lon: -103.8594, url: "https://spearfishsafetyactionplan.com/", note: "Official Spearfish Safety Action Plan website added from manual review." },
  { state: "SD", place: "Spearfish", type: "Report / Method", method: "Partial", gis: "No", lat: 44.4908, lon: -103.8594, url: "https://spearfishsafetyactionplan.com/wp-content/uploads/2026/01/DRAFT_Spearfish_Safety-Action-Plan_20260106.pdf", note: "Spearfish draft Safety Action Plan report added from manual review." },
  { state: "VT", place: "Chittenden County / CCRPC", type: "Report / Method", method: "Yes", gis: "No", lat: 44.4759, lon: -73.2121, url: "https://www.ccrpcvt.org/wp-content/uploads/2026/02/2026-02-02-Draft-Safety-Action-Plan-1.pdf", note: "CCRPA draft Regional Safety Action Plan documents HIN methodology based on severe-crash density per mile." }
  ,
  { state: "VT", place: "Chittenden County / CCRPC", type: "Official Website", method: "Yes", gis: "No", lat: 44.4759, lon: -73.2121, url: "https://www.ccrpcvt.org/our-work/transportation/current-projects/corridors-circulation/regional-safety-action-plan/", note: "Official CCRPC Regional Safety Action Plan project page added from manual review." }
  ,
  { state: "WV", place: "West Virginia DOT VRU", type: "Report / Method", method: "Yes", gis: "No", lat: 38.3498, lon: -81.6326, url: "https://transportation.wv.gov/highways/traffic/SiteAssets/Pages/default/WV%20VRU%20Assessment.pdf", note: "West Virginia VRU Assessment includes High Injury Network analysis and identifies top VRU FSI concentration segments." },
  { state: "WV", place: "West Virginia DOT VRU", type: "Report / Method", method: "Partial", gis: "No", lat: 38.3498, lon: -81.6326, url: "https://www.burgessniple.com/projects/vulnerable-road-user-assessment/", note: "Consultant project page describes WV HIN analysis using crash data and focus-area meetings." },
  { state: "WV", place: "HEPMPO / Hagerstown-Eastern Panhandle", type: "Official Website", method: "Partial", gis: "Partial", lat: 39.4562, lon: -77.9639, url: "https://hepmpo.com/portfolio/city-of-hagerstown-safety-action-plan-2025/", note: "Official HEPMPO City of Hagerstown Safety Action Plan page added from manual review." },
  { state: "WV", place: "HEPMPO / Hagerstown-Eastern Panhandle", type: "Report / Method", method: "Yes", gis: "No", lat: 39.4562, lon: -77.9639, url: "https://hepmpo.com/wp-content/uploads/2025/06/Hagerstown-SAP-FINAL_June-2025.pdf", note: "Hagerstown Safety Action Plan PDF added from manual review." },
  { state: "WV", place: "HEPMPO / Hagerstown-Eastern Panhandle", type: "Dashboard", method: "Partial", gis: "Partial", lat: 39.4562, lon: -77.9639, url: "https://tmp-map.s3.amazonaws.com/hagerstown/hagerstown-sap-map.html", note: "Hagerstown SAP interactive map/dashboard added from manual review." },
  { state: "WY", place: "Cheyenne MPO", type: "Website / Dashboard", method: "Yes", gis: "Partial", lat: 41.14, lon: -104.8202, url: "https://www.plancheyenne.org/safe-streets-4-all/", note: "PlanCheyenne SS4A page links draft safety action plan, High Injury Network map, and interactive safety dashboard." },
  { state: "WY", place: "Cheyenne MPO", type: "Report / Method", method: "Yes", gis: "No", lat: 41.14, lon: -104.8202, url: "https://www.plancheyenne.org/wp-content/uploads/2026/05/2026_05_06-DRAFT-Cheyenne-MPO-Safety-Action-Plan.pdf", note: "Cheyenne MPO draft plan includes High Injury Network methodology and strategies." },
  { state: "WY", place: "Teton County", type: "Dashboard", method: "Partial", gis: "Partial", lat: 43.4799, lon: -110.7624, url: "https://apd.maps.arcgis.com/apps/instant/basic/index.html?appid=b8267f7a8e7d4ab0a41172191043187a", note: "Teton County SS4A dashboard/app URL added from manual review." },
  { state: "WY", place: "Teton County", type: "Report / Method", method: "Yes", gis: "No", lat: 43.4799, lon: -110.7624, url: "https://tetoncountywy.gov/DocumentCenter/View/37325/Teton-County-SS4A-Comprehensive-Safety-Action-Plan_May-2025", note: "Teton County SS4A Comprehensive Safety Action Plan added from manual review." },
  { state: "WY", place: "Crook County", type: "Report / Method", method: "Yes", gis: "No", lat: 44.5893, lon: -104.5697, url: "https://cms2.revize.com/revize/crookscountynew/departments/road_and_bridge/docs/2026/Crook%20County%20SS4A_Safety%20Action%20Plan_2026-04-15.pdf", note: "Crook County SS4A Safety Action Plan includes a High Injury Network." }
  ,
  { state: "AL", place: "TARCOG / North Alabama", type: "Report / Method", method: "Yes", gis: "Partial", lat: 34.7304, lon: -86.5861, url: "https://tarcog.us/wp-content/uploads/Replacement-TARCOG-Final-Plan_v2-4.pdf", note: "TARCOG Safety Action Plan includes county-level High Injury Networks, including Limestone County." },
  { state: "AL", place: "TARCOG / North Alabama", type: "Official Website", method: "Partial", gis: "Partial", lat: 34.7304, lon: -86.5861, url: "https://tarcog.us/growing-our-economy/transportation-projects/", note: "Official TARCOG transportation projects page added from manual review." },
  { state: "AL", place: "Gadsden", type: "Official Website", method: "Partial", gis: "Partial", lat: 34.0143, lon: -86.0066, url: "https://storymaps.arcgis.com/stories/5646fcf924524125972ca387bbf745e9", note: "Gadsden Safety Action Plan StoryMap defines HIN segments; manually confirmed as official website." },
  { state: "AL", place: "Fairhope", type: "Official Website", method: "Partial", gis: "Partial", lat: 30.5229, lon: -87.9033, url: "https://safestreetsfairhope.com/", note: "Official Safe Streets Fairhope project website identified during manual review." },
  { state: "AL", place: "Fairhope", type: "Report / Method", method: "Partial", gis: "Partial", lat: 30.5229, lon: -87.9033, url: "https://www.fairhopeal.gov/community/safe-streets-and-roads-for-all", note: "Fairhope SS4A report/method page identified during manual review; official project website is Safe Streets Fairhope." },
  { state: "MD", place: "Montgomery County", type: "Report / Method", method: "Yes", gis: "Partial", lat: 39.1547, lon: -77.2405, url: "https://zerodeathsmd.gov/wp-content/uploads/2023/02/MontgomeryCounty_-Vision-Zero-2030-Action-Plan.pdf", note: "Montgomery County Vision Zero 2030 Action Plan defines HIN segments as roads with high serious/fatal crash rates." },
  { state: "MD", place: "Montgomery County", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 39.1547, lon: -77.2405, url: "https://montgomeryplanning.org/planning/transportation/vision-zero/", note: "Montgomery Planning Vision Zero page provides program context." },
  { state: "MD", place: "Prince George's County", type: "Website / Dashboard", method: "Partial", gis: "Partial", lat: 38.7849, lon: -76.8721, url: "https://visionzero-princegeorges.hub.arcgis.com/pages/safety-improvements", note: "Prince George's Vision Zero page describes its HIN as one-mile roadway segments with high severity pedestrian/cyclist crashes." },
  { state: "MD", place: "Prince George's County", type: "Report / Method", method: "Yes", gis: "No", lat: 38.7849, lon: -76.8721, url: "https://www.princegeorgescountymd.gov/sites/default/files/Vision-Zero-High-Injury-Network.pdf", note: "Prince George's County Vision Zero High Injury Network PDF added from manual review." },
  { state: "NE", place: "Sidney", type: "Official Website", method: "Partial", gis: "No", lat: 41.1428, lon: -102.9777, url: "https://storymaps.arcgis.com/stories/c65f36538ebf42f9951fd2f2817bb31c", note: "Sidney SS4A StoryMap/official page added from manual review." },
  { state: "NE", place: "Sidney", type: "Report / Method", method: "Partial", gis: "No", lat: 41.1428, lon: -102.9777, url: "https://static1.squarespace.com/static/6615b590235f9a1f07a1f622/t/6901292b59c91c72ba11e3f6/1761683755900/1.%2BSS4A%2BAction%2BPlan%2B%E2%80%94%2BSidney%2BNE.pdf", note: "Sidney SS4A Action Plan identifies intersections and corridors making up the high-injury network." },
  { state: "NE", place: "Scottsbluff", type: "Official Website", method: "Partial", gis: "No", lat: 41.8666, lon: -103.6672, url: "https://storymaps.arcgis.com/stories/cffba834e1a342238ea3480f3b2ffdb6", note: "Scottsbluff SS4A StoryMap/official page added from manual review." },
  { state: "NE", place: "Scottsbluff", type: "Report / Method", method: "Partial", gis: "No", lat: 41.8666, lon: -103.6672, url: "https://static1.squarespace.com/static/6615b590235f9a1f07a1f622/t/6a15cd4c2d6662149be8eb63/1779813708247/0.%2BPublic%2BPlan%2BDraft%2BScottsbluff%2BSS4A%2B5_22_26.pdf", note: "Scottsbluff draft SS4A plan includes High Injury Network and traffic-control analysis." }
  ,
  { state: "CA", place: "San Francisco", type: "Dashboard", method: "Partial", gis: "Partial", lat: 37.7749, lon: -122.4194, url: "https://www.arcgis.com/apps/mapviewer/index.html?webmap=dc5040dda41242b5a87ae79fd343e4e8", note: "San Francisco Vision Zero High Injury Network map viewer added from manual review." },
  { state: "CA", place: "San Francisco", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 37.7749, lon: -122.4194, url: "https://data.sfgov.org/Health-and-Social-Services/Map-of-2024-High-Injury-Network/je98-scwe", note: "San Francisco 2024 High Injury Network open data page added from manual review." },
  { state: "CA", place: "Los Angeles", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 34.0522, lon: -118.2437, url: "https://www.arcgis.com/home/item.html?id=488062f00db44ef0a29bf481aa337cb3", note: "Los Angeles High Injury Network ArcGIS item; manually classified as GIS." },
  { state: "CA", place: "Sonoma County", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 38.578, lon: -122.9888, url: "https://www.arcgis.com/home/item.html?id=7bba31bb6246412f88bf3f847bb5ebe6", note: "Sonoma County High Injury Network all-modes Feature Service." },
  { state: "FL", place: "Jacksonville", type: "Dashboard", method: "Partial", gis: "Partial", lat: 30.3322, lon: -81.6557, url: "https://kai.maps.arcgis.com/apps/webappviewer/index.html?id=d09e934fe3084258a3b2cd55961a0207", note: "Jacksonville VZAP HIN web app viewer added from manual review." },
  { state: "FL", place: "Pinellas County / Forward Pinellas", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 27.9659, lon: -82.8001, url: "https://www.arcgis.com/home/item.html?id=eef849cfd05e4bf89b30334124c41190", note: "Forward Pinellas High Injury Network public Feature Service candidate." },
  { state: "FL", place: "Broward County", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 26.1901, lon: -80.3659, url: "https://www.arcgis.com/home/item.html?id=8101b90893614b8492a24ee50da4bc58", note: "Broward/Deerfield Beach HIN sections public Feature Service." },
  { state: "IL", place: "Illinois DOT VRU HIN", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.7817, lon: -89.6501, url: "https://www.arcgis.com/home/item.html?id=fa0ebec9a1cc495ba53d8c1061f41b88", note: "Illinois VRU High-Injury Network public Feature Service." },
  { state: "IL", place: "Illinois DOT VRU HIN", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.7817, lon: -89.6501, url: "https://www.arcgis.com/home/item.html?id=f937c823f7c64d73b64abf0b4d54969e", note: "Current IDOT High-Injury Network public Feature Service." },
  { state: "KY", place: "Louisville Metro", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 38.2527, lon: -85.7585, url: "https://www.arcgis.com/home/item.html?id=8a3987b9b1a04f10b6458b0040545ec3", note: "Louisville Metro High Injury Network public GIS item." },
  { state: "MA", place: "Boston Region MPO", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 42.3601, lon: -71.0589, url: "https://www.arcgis.com/home/item.html?id=c97fa236be9b491ab1ba591783c6c8cd", note: "Boston Region MPO regional segment priority network Feature Service." },
  { state: "MI", place: "SEMCOG", type: "Dashboard", method: "Partial", gis: "Partial", lat: 42.3314, lon: -83.0458, url: "https://semcog.maps.arcgis.com/apps/instant/basic/index.html?appid=66919d6b5b694c058395c1c2632af582", note: "SEMCOG High Injury Network web mapping application URL replaced from manual review." },
  { state: "NJ", place: "DVRPC NJ Regional HIN", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.9526, lon: -75.1652, url: "https://www.arcgis.com/home/item.html?id=1cc31f13038d452a8e4e0cddfee530fa", note: "DVRPC New Jersey Regional High Injury Network Feature Service." },
  { state: "NJ", place: "DVRPC NJ Regional HIN", type: "Report / Method", method: "Yes", gis: "Yes", lat: 39.9526, lon: -75.1652, url: "https://github.com/dvrpc/high-injury-network", note: "DVRPC public GitHub repository documents and implements the Regional High Injury Network sliding-window method." },
  { state: "NC", place: "Charlotte", type: "Dashboard", method: "Partial", gis: "Partial", lat: 35.2271, lon: -80.8431, url: "https://experience.arcgis.com/experience/3fba798d7c1d45009d512909a08374dc", note: "Charlotte High Injury Network dashboard URL replaced from manual review." },
  { state: "OH", place: "MORPC / Central Ohio", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.9612, lon: -82.9988, url: "https://www.arcgis.com/home/item.html?id=8f4060dc7be34bfc97a22f2cc1ad4e04", note: "MORPC High Injury Network 2019 Feature Service." },
  { state: "OH", place: "Columbus", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.9612, lon: -82.9988, url: "https://www.arcgis.com/home/item.html?id=fcb5f2d3577046dd8fd4b41fe2898f70", note: "Vision Zero Columbus High Injury Network ArcGIS item manually confirmed as GIS." },
  { state: "PA", place: "Pittsburgh", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 40.4406, lon: -79.9959, url: "https://www.arcgis.com/home/item.html?id=5f20c480f43642f191b275b8a68ca06b", note: "Pittsburgh High Injury Network Feature Service." },
  { state: "PA", place: "Pittsburgh", type: "Official Website", method: "Partial", gis: "Yes", lat: 40.4406, lon: -79.9959, url: "https://engage.pittsburghpa.gov/vision-zero", note: "Official Pittsburgh Vision Zero engagement site added from manual review." },
  { state: "PA", place: "Pittsburgh", type: "Dashboard", method: "Partial", gis: "Yes", lat: 40.4406, lon: -79.9959, url: "https://pittsburghpa.maps.arcgis.com/apps/instant/interactivelegend/index.html?appid=e9a7cec4ad854b6e9afde646b44575e8", note: "Pittsburgh interactive HIN dashboard added from manual review." },
  { state: "TN", place: "Nashville", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 36.1627, lon: -86.7816, url: "https://www.arcgis.com/home/item.html?id=c095dec5ec304dd1b3492933ba9976ad", note: "Nashville Vision Zero High Injury Network Feature Service." },
  { state: "TX", place: "Austin", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 30.2672, lon: -97.7431, url: "https://www.arcgis.com/home/item.html?id=b6f5162c668d41f8aade4b124a7042eb", note: "Austin High Injury Network Feature Service." },
  { state: "TX", place: "Houston", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 29.7604, lon: -95.3698, url: "https://www.arcgis.com/home/item.html?id=3d341f479f5e4d7db05fc583d24de976", note: "Houston Vision Zero High Injury Network 2022 Feature Service." },
  { state: "WA", place: "Seattle", type: "Dashboard", method: "Partial", gis: "Partial", lat: 47.6062, lon: -122.3321, url: "https://seattlecitygis.maps.arcgis.com/apps/instant/sidebar/index.html?appid=1fe714182b874860b0b822c55171c244", note: "Seattle Vision Zero High Injury Network web mapping application URL replaced from manual review." },
  { state: "AZ", place: "NACOG / Northern Arizona", type: "Dashboard", method: "Partial", gis: "Partial", lat: 35.1983, lon: -111.6513, url: "https://www.arcgis.com/home/item.html?id=388eef13040a4fb7b86aac2a827b42a8", note: "Northern Arizona RTSP High Injury Network web mapping application." },
  { state: "AZ", place: "MetroPlan Flagstaff", type: "Dashboard", method: "Partial", gis: "Partial", lat: 35.1983, lon: -111.6513, url: "https://www.arcgis.com/home/item.html?id=ebb3781330704f979bd58ad1b4755d4f", note: "MetroPlan Flagstaff 2020-2024 High Injury Network web mapping application." },
  { state: "AR", place: "Northwest Arkansas Regional Planning Commission", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 36.3729, lon: -94.2088, url: "https://www.arcgis.com/home/item.html?id=afd9efee28b74041a84a775ff20abb42", note: "Northwest Arkansas High Injury Network view Feature Service." },
  { state: "AR", place: "Northwest Arkansas Regional Planning Commission", type: "Report / Method", method: "Yes", gis: "No", lat: 36.3729, lon: -94.2088, url: "https://www.nwarpc.org/wp-content/uploads/2024/05/NW-Arkansas-Vision-Zero-Plan__BODYAPPENDICES_web.pdf", note: "Northwest Arkansas Vision Zero plan PDF added from manual review." },
  { state: "GA", place: "Atlanta Regional Commission", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 33.749, lon: -84.388, url: "https://www.arcgis.com/home/item.html?id=03f0e265b17e46b3b78ec630209af578", note: "Atlanta Regional Commission Regional High Injury Network Feature Service." },
  { state: "KS", place: "Kansas DOT VRU HIN", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.0473, lon: -95.6752, url: "https://www.arcgis.com/home/item.html?id=d832626ad2d44b6c9e176abe87c4d04c", note: "KDOT VRU High Injury Network Feature Service." },
  { state: "NM", place: "New Mexico DOT VRU HIN", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 35.687, lon: -105.9378, url: "https://www.arcgis.com/home/item.html?id=338ec403e50947618f1b7ce7f167fdeb", note: "New Mexico DOT VRU Analysis GIS item; recategorized from dashboard during manual review." },
  { state: "TX", place: "Harris County", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 29.7604, lon: -95.3698, url: "https://www.arcgis.com/home/item.html?id=1df3ac4c2a674839b63cabaf8fb21420", note: "Harris County High Injury Network public dashboard Feature Service." },
  { state: "MD", place: "Montgomery County", type: "Dashboard", method: "Partial", gis: "Partial", lat: 39.1547, lon: -77.2405, url: "https://www.arcgis.com/home/item.html?id=96f883269599428e97af7b89412ae356", note: "Montgomery County High Injury Network web mapping application." },
  { state: "MD", place: "Montgomery County", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 39.1547, lon: -77.2405, url: "https://www.arcgis.com/home/item.html?id=41be5ec11b044d3b85f25e934efa0eb3", note: "Montgomery County 2017 Vision Zero High Injury Network Feature Service." },
  { state: "MD", place: "Prince George's County", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 38.7849, lon: -76.8721, url: "https://www.arcgis.com/home/item.html?id=a6da789bbe8a47a3afca6b767a08aa52", note: "Prince George's County combined High Injury Network Feature Service." },
  { state: "WY", place: "Cheyenne MPO", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 41.14, lon: -104.8202, url: "https://www.arcgis.com/home/item.html?id=362e3372f7e64f398b17f81e6791b454", note: "Cheyenne MPO HIN Network Feature Service." },
  { state: "WY", place: "Cheyenne MPO", type: "Dashboard", method: "Partial", gis: "Partial", lat: 41.14, lon: -104.8202, url: "https://clcgisc.maps.arcgis.com/apps/instant/sidebar/index.html?appid=60f85502dd324b8f8776166fce23a8ff", note: "Cheyenne MPO HIN Network dashboard URL replaced from manual review." },
  { state: "WY", place: "Teton County", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 43.4799, lon: -110.7624, url: "https://www.arcgis.com/home/item.html?id=d6b70518c4e3426dbcffa6203206ae54", note: "WYDOT/Teton County HIN Feature Service candidate." }
  ,
  { state: "CA", place: "Los Angeles", type: "Official Website", method: "Partial", gis: "Partial", lat: 34.0522, lon: -118.2437, url: "https://ladotlivablestreets.org/programs/vision-zero/maps", note: "Official LADOT Vision Zero maps page describes the Los Angeles High-Injury Network." },
  { state: "CA", place: "Los Angeles", type: "Report / Method", method: "Yes", gis: "No", lat: 34.0522, lon: -118.2437, url: "https://ladot.lacity.gov/sites/default/files/documents/la-vision-zero-safety-study-2024.pdf", note: "LADOT Vision Zero Safety Study PDF added from manual review." },
  { state: "FL", place: "Broward County", type: "Official Website", method: "Partial", gis: "Partial", lat: 26.1901, lon: -80.3659, url: "https://broward-safety-action-plan-browardmpo.hub.arcgis.com/pages/the-action-plan", note: "Official Broward Safety Action Plan hub page with HIN discussion." },
  { state: "KY", place: "Louisville Metro", type: "Official Website", method: "Partial", gis: "Partial", lat: 38.2527, lon: -85.7585, url: "https://louisvilleky.gov/government/vision-zero-louisville/high-injury-network", note: "Official Vision Zero Louisville High Injury Network page." },
  { state: "NJ", place: "DVRPC NJ Regional HIN", type: "Official Website", method: "Partial", gis: "Yes", lat: 39.9526, lon: -75.1652, url: "https://catalog.dvrpc.org/dataset/dvrpc-new-jersey-regional-high-injury-network-rhin", note: "Official DVRPC catalog page for the New Jersey Regional High Injury Network." },
  { state: "NC", place: "Charlotte", type: "Official Website", method: "Partial", gis: "Partial", lat: 35.2271, lon: -80.8431, url: "https://www.charlottenc.gov/City-Government/Initiatives-and-Involvement/Vision-Zero", note: "Official Charlotte Vision Zero program page." },
  { state: "OK", place: "Oklahoma City", type: "Official Website", method: "Partial", gis: "Partial", lat: 35.4676, lon: -97.5164, url: "https://vision.okc.gov/vision-zero", note: "Official Oklahoma City Vision Zero page." },
  { state: "TN", place: "Nashville", type: "Official Website", method: "Partial", gis: "Partial", lat: 36.1627, lon: -86.7816, url: "https://www.nashville.gov/departments/transportation/projects/high-injury-network", note: "Official Nashville High Injury Network project page." },
  { state: "UT", place: "Mountainland Association of Governments", type: "Official Website", method: "Partial", gis: "Partial", lat: 40.2338, lon: -111.6585, url: "https://ss4a.magutah.gov/index.html", note: "Official MAG Safe Streets for All project site." },
  { state: "KS", place: "Kansas DOT VRU HIN", type: "Official Website", method: "Partial", gis: "Partial", lat: 39.0473, lon: -95.6752, url: "https://www.ksdot.gov/travel/traveler-safety/bicycle-pedestrian-safety", note: "Official KDOT bicycle and pedestrian safety page linking Kansas VRU safety work." },
  { state: "CA", place: "Sonoma County", type: "Official Website", method: "Partial", gis: "Partial", lat: 38.578, lon: -122.9888, url: "https://scta.ca.gov/vz/", note: "Official SCTA Vision Zero program page." },
  { state: "WY", place: "Teton County", type: "Official Website", method: "Partial", gis: "Partial", lat: 43.4799, lon: -110.7624, url: "https://tetoncountywy.gov/2730/Safe-Streets-For-All-SS4A", note: "Official Teton County Safe Streets For All project page." },
  { state: "WY", place: "Crook County", type: "Official Website", method: "Partial", gis: "No", lat: 44.5893, lon: -104.5697, url: "https://crookcountyss4a.com/#plan-area-map", note: "Official Crook County SS4A project website added from manual review." }
  ,
  { state: "CA", place: "Alameda", type: "Official Website", method: "Partial", gis: "No", lat: 37.7652, lon: -122.2416, url: "https://www.alamedaca.gov/Departments/Planning-Building-and-Transportation/Transportation/Vision-Zero#section-4", note: "Official Alameda Vision Zero page section references High Injury Corridors." },
  { state: "CA", place: "Alameda", type: "Report / Method", method: "Partial", gis: "No", lat: 37.7652, lon: -122.2416, url: "https://www.alamedaca.gov/files/assets/public/departments/alameda/transportation/vision-zero/alamedavisionzeroactionplanfinal.pdf", note: "Alameda Vision Zero Action Plan provides the adopted Vision Zero plan context." },
  { state: "CA", place: "Alameda", type: "Dashboard", method: "Partial", gis: "Partial", lat: 37.7652, lon: -122.2416, url: "https://storymaps.arcgis.com/stories/3beeb9076ed44bbfbe6293e3f2331047", note: "Alameda StoryMap/dashboard added from manual review." },
  { state: "CA", place: "Berkeley", type: "Official Website", method: "Partial", gis: "No", lat: 37.8715, lon: -122.273, url: "https://berkeleyca.gov/your-government/our-work/capital-projects/claremont-quick-build", note: "Official Berkeley project page references Vision Zero High-Injury Streets and the Vision Zero Program." },
  { state: "CA", place: "Berkeley", type: "Report / Method", method: "Partial", gis: "No", lat: 37.8715, lon: -122.273, url: "https://berkeleyca.gov/sites/default/files/2022-02/Berkeley-Vision-Zero-Action-Plan.pdf", note: "Berkeley Vision Zero Action Plan identifies Vision Zero High-Injury Streets." },
  { state: "CA", place: "Berkeley", type: "Dashboard", method: "Partial", gis: "Partial", lat: 37.8715, lon: -122.273, url: "https://dashboards.mysidewalk.com/bayviz-berkeley-cefc579f7463/high-injury-network", note: "BayViz page provides a Berkeley High Injury Network view." },
  { state: "CA", place: "Contra Costa County", type: "Official Website", method: "Partial", gis: "No", lat: 37.8534, lon: -121.9018, url: "https://ccta.ca.gov/planning/countywide-vision-zero/", note: "Official CCTA countywide Vision Zero page references the adopted high-injury network." },
  { state: "CA", place: "Contra Costa County", type: "Report / Method", method: "Yes", gis: "No", lat: 37.8534, lon: -121.9018, url: "https://www.contracosta.ca.gov/DocumentCenter/View/74273/Vision-Zero-Final-Report-February-2022-PDF?bidId=", note: "Contra Costa Vision Zero report defines HIN as High Injury Network." },
  { state: "CA", place: "Contra Costa County", type: "Dashboard", method: "Partial", gis: "Partial", lat: 37.8534, lon: -121.9018, url: "https://storymaps.arcgis.com/stories/7872039e8d764062a73cb3a7a75186b6", note: "Contra Costa Vision Zero StoryMap/dashboard added from manual review." },
  { state: "CA", place: "Daly City", type: "Official Website", method: "Partial", gis: "No", lat: 37.6879, lon: -122.4702, url: "https://www.dalycity.org/1125/Vision-Zero", note: "Official Daly City Vision Zero page states that serious and fatal crashes are concentrated on the city's High Injury Network." },
  { state: "CA", place: "Daly City", type: "Report / Method", method: "Yes", gis: "No", lat: 37.6879, lon: -122.4702, url: "https://www.dalycity.org/DocumentCenter/View/3369/Vision-Zero-Action-Plan-2020-PDF", note: "Daly City Vision Zero Action Plan includes High Injury Network terminology and crash analysis." },
  { state: "CA", place: "Sacramento", type: "Official Website", method: "Partial", gis: "Partial", lat: 38.5816, lon: -121.4944, url: "https://www.cityofsacramento.gov/public-works/mobility-and-sustainability/transportation-planning/vision-zero.html", note: "Official Sacramento Vision Zero page states the action plan identifies a high injury network." },
  { state: "CA", place: "Sacramento", type: "Dashboard", method: "Partial", gis: "Partial", lat: 38.5816, lon: -121.4944, url: "https://experience.arcgis.com/experience/e6a8da7652754c66a549e60a20e5f5cd", note: "Sacramento interactive Vision Zero page includes the High Injury Network view." },
  { state: "CA", place: "Sacramento", type: "Report / Method", method: "Yes", gis: "No", lat: 38.5816, lon: -121.4944, url: "https://www.cityofsacramento.gov/content/dam/portal/pw/mas/transportation-planning/visionzero/vzap-2025-26/Appendix%20C%20-%20HIN%20Methodology.pdf", note: "Sacramento Appendix C HIN methodology PDF added from manual review." },
  { state: "CA", place: "Oakland", type: "Official Website", method: "Partial", gis: "Partial", lat: 37.8044, lon: -122.2712, url: "https://www.oaklandca.gov/Public-Safety-Streets/Traffic-Safety/2024-High-Injury-Network-HIN", note: "Official Oakland 2024 HIN page describes corridors and intersections where severe and fatal crashes are concentrated." },
  { state: "CA", place: "Oakland", type: "Dashboard", method: "Partial", gis: "Partial", lat: 37.8044, lon: -122.2712, url: "https://oakgis.maps.arcgis.com/apps/instant/portfolio/index.html?appid=ba359f980ec0412f8804752d445f0a88", note: "Oakland HIN ArcGIS portfolio/dashboard added from manual review." },
  { state: "CA", place: "Oakland", type: "Report / Method", method: "Partial", gis: "No", lat: 37.8044, lon: -122.2712, url: "https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fcao-94612.s3.us-west-2.amazonaws.com%2Fdocuments%2F2024_HIN_240802.pptx&wdOrigin=BROWSELINK", note: "Oakland 2024 HIN presentation source added as a supporting method document; source is an Office/PPTX viewer rather than a PDF." },
  { state: "IL", place: "Cook County", type: "Official Website", method: "Partial", gis: "No", lat: 41.8781, lon: -87.6298, url: "https://engage.cmap.illinois.gov/cook", note: "Cook County Safety Action Plan official engagement page added from manual review; replaces prior Chicago entry." },
  { state: "IL", place: "Cook County", type: "Report / Method", method: "Yes", gis: "No", lat: 41.8781, lon: -87.6298, url: "https://cmap.illinois.gov/wp-content/uploads/dlm_uploads/Cook_SafetyActionPlan.pdf", note: "Cook County Safety Action Plan PDF added from manual review." },
  { state: "IL", place: "Cook County", type: "Dashboard", method: "Partial", gis: "Partial", lat: 41.8781, lon: -87.6298, url: "https://experience.arcgis.com/experience/c565ed648504489fa7e8fb6dc5e5f266", note: "Cook County Safety Action Plan dashboard added from manual review." },
  { state: "MD", place: "Rockville", type: "Official Website", method: "Partial", gis: "No", lat: 39.084, lon: -77.1528, url: "https://www.rockvillemd.gov/projects/vision-zero/", note: "Official Rockville Vision Zero page links a Vision Zero High Injury Network." },
  { state: "MD", place: "Rockville", type: "Report / Method", method: "Yes", gis: "No", lat: 39.084, lon: -77.1528, url: "https://www.rockvillemd.gov/wp-content/uploads/2025/09/Vision-Zero-Crash-Analysis-2017-2021.pdf", note: "Rockville Vision Zero crash analysis PDF added from manual review." },
  { state: "SC", place: "Columbia", type: "Official Website", method: "Partial", gis: "No", lat: 34.0007, lon: -81.0348, url: "https://planninganddevelopment.columbiasc.gov/safe-streets/", note: "Official Columbia, SC Safe Streets page added from manual review; replaces prior CoMo link." },
  { state: "SC", place: "Columbia", type: "Dashboard", method: "Partial", gis: "Partial", lat: 34.0007, lon: -81.0348, url: "https://experience.arcgis.com/experience/c15a6c9818174203a4e475496a0333d9", note: "Columbia, SC dashboard added from manual review." },
  { state: "NC", place: "Durham", type: "Official Website", method: "Partial", gis: "Partial", lat: 35.994, lon: -78.8986, url: "https://www.durhamnc.gov/2995/Vision-Zero", note: "Official Durham Vision Zero page defines the High Injury Network and states it contains 10% of city streets." },
  { state: "NC", place: "Durham", type: "Report / Method", method: "Partial", gis: "No", lat: 35.994, lon: -78.8986, url: "https://www.durhamnc.gov/2995/Vision-Zero#docaccess-3c522e91cca55d451991bcc0b1e7bddc", note: "Durham Vision Zero report/document anchor added from manual review." },
  { state: "NC", place: "Durham", type: "Dashboard", method: "Partial", gis: "Partial", lat: 35.994, lon: -78.8986, url: "https://www.arcgis.com/apps/dashboards/fd720475a8de48ef82f801dc8d6d6677", note: "Durham Vision Zero dashboard lets users view results along the HIN." },
  { state: "NC", place: "Durham", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 35.994, lon: -78.8986, url: "https://durhamnc.maps.arcgis.com/apps/webappviewer/index.html?id=4375752dc1e040e895e9211efe31d4a3", note: "Durham HIN GIS/web map viewer added from manual review." },
  { state: "NJ", place: "Hoboken", type: "Official Website", method: "Partial", gis: "No", lat: 40.7439, lon: -74.0324, url: "https://www.vzhoboken.com/", note: "Official Hoboken Vision Zero site includes High Crash Network materials." },
  { state: "NJ", place: "Hoboken", type: "Report / Method", method: "Partial", gis: "No", lat: 40.7439, lon: -74.0324, url: "https://www.vzhoboken.com/_files/ugd/365b92_f8391d8e75ba43c8accfc70e7c995ced.pdf", note: "Hoboken Vision Zero Action Plan includes high crash network/high crash locations." },
  { state: "NJ", place: "Jersey City", type: "Official Website", method: "Partial", gis: "Partial", lat: 40.7178, lon: -74.0431, url: "https://visionzero-jerseycity.hub.arcgis.com/", note: "Official Jersey City Vision Zero Hub states that the High-Injury Network identifies streets and intersections with the most frequent and severe crashes." },
  { state: "NJ", place: "Jersey City", type: "Report / Method", method: "Partial", gis: "No", lat: 40.7178, lon: -74.0431, url: "https://cdnsm5-hosted.civiclive.com/UserFiles/Servers/Server_6189660/File/Community/Transportation/Vision%20Zero/Vision%20Zero_RP.pdf", note: "Jersey City Vision Zero Action Plan includes city High Injury Network material." },
  { state: "OR", place: "Eugene", type: "Official Website", method: "Partial", gis: "No", lat: 44.0521, lon: -123.0868, url: "https://www.eugene-or.gov/4270/Vision-Zero", note: "Official Eugene Vision Zero page describes its High Crash Network." },
  { state: "OR", place: "Eugene", type: "Report / Method", method: "Yes", gis: "No", lat: 44.0521, lon: -123.0868, url: "https://www.eugene-or.gov/DocumentCenter/View/52323/Vision-Zero-Action-Plan", note: "Eugene Vision Zero Action Plan includes a High Crash Network section." },
  { state: "PA", place: "Harrisburg", type: "Official Website", method: "Partial", gis: "Partial", lat: 40.2732, lon: -76.8867, url: "https://harrisburgpa.gov/services/engineer/vision_zero.php", note: "Official Harrisburg Vision Zero page describes interactive maps termed a High Injury Network." },
  { state: "PA", place: "Harrisburg", type: "Report / Method", method: "Partial", gis: "No", lat: 40.2732, lon: -76.8867, url: "https://cms2.revize.com/revize/harrisburgpa/Vision%20Zero%20Plan%20Update.pdf", note: "Harrisburg Year Six Update includes an update of the High Injury Network." },
  { state: "PA", place: "Harrisburg", type: "GIS / Data", method: "Partial", gis: "Yes", lat: 40.2732, lon: -76.8867, url: "https://cohbg.maps.arcgis.com/apps/instant/sidebar/index.html?appid=d9c14a7edbc84446a6e3f706132ab8bf", note: "Harrisburg HIN GIS/map link added from manual review; dashboard was not confirmed." },
  { state: "VA", place: "Alexandria", type: "Official Website", method: "Partial", gis: "Partial", lat: 38.8048, lon: -77.0469, url: "https://www.alexandriava.gov/VisionZero", note: "Official Alexandria Vision Zero page defines the High Injury Network and links HIN map/dashboard materials." },
  { state: "VA", place: "Alexandria", type: "Report / Method", method: "Partial", gis: "No", lat: 38.8048, lon: -77.0469, url: "https://media.alexandriava.gov/docs-archives/tes/info/vision-zero-action-plan-final%3D12012017.pdf", note: "Alexandria Vision Zero Action Plan includes the city's High Injury Network." },
  { state: "WA", place: "Bellevue", type: "Official Website", method: "Partial", gis: "Partial", lat: 47.6101, lon: -122.2015, url: "https://bellevuewa.gov/city-government/departments/transportation/safety-and-maintenance/traffic-safety/vision-zero", note: "Official Bellevue Vision Zero page states most fatal and serious-injury collisions occur on the High Injury Network." },
  { state: "WA", place: "Bellevue", type: "Report / Method", method: "Partial", gis: "No", lat: 47.6101, lon: -122.2015, url: "https://bellevuewa.gov/sites/default/files/media/pdf_document/2022/2021_VZAP_Final_Signed.pdf", note: "Bellevue 2021 Vision Zero Action Plan update includes HIN corridor countermeasure actions." },
  { state: "WA", place: "Bellevue", type: "Dashboard", method: "Partial", gis: "Partial", lat: 47.6101, lon: -122.2015, url: "https://storymaps.arcgis.com/stories/14093429038345039816d6d72a02df77", note: "Bellevue Vision Zero StoryMap provides an interactive public plan view." }
];

function regionName(resource) {
  const name = resource.place
    .replace(/\s+(2022|2025)\s+Methodology$/i, "")
    .replace(/\s+Methodology$/i, "")
    .replace(/\s+HIN\s+(Dashboard|REST Layer|layer)$/i, "")
    .replace(/\s+REST Layer$/i, "")
    .replace(/\s+ArcGIS Hub$/i, "")
    .replace(/\s+Viewer$/i, "")
    .replace(/\s+Vision Zero$/i, "")
    .replace(/\s+LOJIC HIN GIS$/i, "")
    .trim();

  const aliases = {
    "San Francisco": "San Francisco",
    "Los Angeles": "Los Angeles",
    "MetroPlan": "MetroPlan Orlando",
    "MetroPlan Orlando": "MetroPlan Orlando",
    "Tampa": "Tampa",
    "Hillsborough County / Plan Hillsborough": "Hillsborough County / Plan Hillsborough",
    "Miami-Dade": "Miami-Dade County",
    "Jacksonville": "Jacksonville",
    "Forward Pinellas": "Pinellas County / Forward Pinellas",
    "Sarasota/Manatee MPO": "Sarasota-Manatee MPO",
    "Palm Beach TPA": "Palm Beach County / Palm Beach TPA",
    "River to Sea TPO": "Volusia-Flagler / River to Sea TPO",
    "Broward Safety Action Plan": "Broward County",
    "Space Coast TPO": "Brevard County / Space Coast TPO",
    "Louisville": "Louisville Metro",
    "Louisville HIN": "Louisville Metro",
    "Illinois VRU HIN": "Illinois DOT VRU HIN",
    "O‘ahu MPO": "O‘ahu / Honolulu",
    "Arlington County": "Arlington",
    "Philadelphia": "Philadelphia",
    "District of Columbia": "District of Columbia",
    "Vision Zero DC": "District of Columbia",
    "Austin": "Austin",
    "Seattle": "Seattle"
  };

  return aliases[name] || name;
}

function linkCategory(resource) {
  const type = resource.type.toLowerCase();
  const url = resource.url.toLowerCase();
  if (url.endsWith(".pdf") || url.includes(".pdf?") || url.includes("showpublisheddocument") || url.includes("/documentcenter/view/")) return "report";
  if (type === "report / method" && url.includes("fairhopeal.gov/community/safe-streets-and-roads-for-all")) return "report";
  if (type === "report / method" && url.includes("#docaccess")) return "report";
  if (type === "report / method" && url.includes("officeapps.live.com")) return "report";
  if (type === "report / method" && url.includes("visionzero.dc.gov/pages/2022-update")) return "report";
  if (type === "report / method" && url.includes("psrc.org/media/9265")) return "report";
  if (type === "report / method" && url.includes("oahumpo.org/?wpfb_dl=3393")) return "report";
  if (type === "report / method" && url.includes("user-kcmpnye.cld.bz/vision-zero-greensboro")) return "report";
  if (type === "report / method" && url.includes("drive.google.com/drive/folders/1nygmd")) return "report";
  if (type === "report / method" && url.includes("github.com/dvrpc/high-injury-network")) return "report";
  if (type === "report / method" && url.includes("data.cityofnewyork.us/transportation/vision-zero-base-report")) return "report";
  if (type === "report / method" && url.includes("tigard-or.gov/home/showdocument")) return "report";
  if (type === "report / method" && url.includes("austin.widen.net/s/dmjlf7rwjj/austin-strategic-mobility-plan")) return "report";
  if (type === "report / method" && url.includes("drive.google.com/file/d/1umqg2rnrwhublxc7k-tsph-2uyx04n1f")) return "report";
  if (type === "gis / data" || type === "gis rest" || type === "open data") return "gis";
  if (type === "official website") return "official";
  if (url.includes("dashboard") || url.includes("experience.arcgis") || url.includes("storymaps.arcgis") || url.includes("maps.arcgis.com/apps") || url.includes("showcase.infocommunity") || url.includes("reports.mysidewalk.com")) return "dashboard";
  if (url.includes("featureserver") || url.includes("mapserver") || url.includes("opendata") || url.includes("geohub") || url.includes("/datasets/") || url.includes("/dataset/") || url.includes("/maps/")) return "gis";
  if (type === "dashboard" || type === "web mapping application" || type === "web map" || type === "storymap") return "dashboard";
  return "official";
}

function buildResourceGroups() {
  const groups = new Map();
  resources.forEach((resource) => {
    const place = regionName(resource);
    const key = `${resource.state}|${place}`;
    if (!groups.has(key)) {
      groups.set(key, {
        state: resource.state,
        place,
        lat: resource.lat,
        lon: resource.lon,
        method: resource.method,
        gis: resource.gis,
        notes: [],
        links: { official: [], report: [], dashboard: [], gis: [] }
      });
    }
    const group = groups.get(key);
    group.method = mergeStatus(group.method, resource.method);
    group.gis = mergeStatus(group.gis, resource.gis);
    group.notes.push(resource.note);
    group.links[linkCategory(resource)].push({
      label: linkLabel(resource),
      url: resource.url
    });
  });

  return [...groups.values()].map((group) => ({
    ...group,
    notes: [...new Set(group.notes)],
    links: {
      official: dedupeLinks(group.links.official),
      report: dedupeLinks(group.links.report),
      dashboard: dedupeLinks(group.links.dashboard),
      gis: dedupeLinks(group.links.gis)
    }
  }));
}

function mergeStatus(current, next) {
  const rank = { "Not found": 0, "Not confirmed": 0, No: 0, Partial: 1, Yes: 2 };
  return (rank[next] || 0) > (rank[current] || 0) ? next : current;
}

function linkLabel(resource) {
  const category = linkCategory(resource);
  if (category === "gis") return resource.type.includes("REST") ? "REST / Query" : "Open Data";
  if (category === "report") return resource.url.toLowerCase().includes(".pdf") || resource.url.toLowerCase().includes("showpublisheddocument") || resource.url.toLowerCase().includes("/documentcenter/view/") ? "PDF" : "Report / Method";
  if (category === "dashboard") return resource.url.includes("storymaps.arcgis") ? "StoryMap" : "Dashboard";
  return "Website";
}

function dedupeLinks(links) {
  const seen = new Set();
  return links.filter((link) => {
    if (seen.has(link.url)) return false;
    seen.add(link.url);
    return true;
  });
}

const cityGroups = buildResourceGroups();
window.hinInventoryData = { states, cityGroups, resources };
const stateLinks = {
  CA: ["https://www.visionzerosf.org/maps-data/", "https://ladotlivablestreets.org/programs/vision-zero/maps"],
  FL: ["https://metroplanorlando.gov/safety/monitoring-and-progress/", "https://city-tampa.opendata.arcgis.com/datasets/tampa%3A%3Ahigh-injury-network/about", "https://visionzeromdc.miamidade.gov/"],
  KY: ["https://louisvilleky.gov/government/vision-zero-louisville/high-injury-network", "https://louisvilleky.gov/sites/default/files/2024-01/high-injury-network_methodology_vzl_jan_2024.pdf"],
  MA: ["https://www.ctps.org/visionzero", "https://www.ctps.org/data/pdf/plans/VisionZero/VisionZero-2026/2026-03-05%20Vision%20Zero%20Appendix%20C.pdf", "https://experience.arcgis.com/experience/d733561d1f434135b03a772acc0906e1", "https://www.arcgis.com/home/item.html?id=c97fa236be9b491ab1ba591783c6c8cd"],
  NJ: ["https://catalog.dvrpc.org/dataset/dvrpc-new-jersey-regional-high-injury-network-rhin", "https://www.arcgis.com/home/item.html?id=1cc31f13038d452a8e4e0cddfee530fa"],
  NY: ["https://vzv.nyc/"],
  PA: ["https://opendataphilly.org/datasets/vision-zero-high-injury-network/", "https://visionzerophl.com/"],
  TX: ["https://www.austintexas.gov/transportation-public-works/programs/vision-zero", "https://www.houstontx.gov/visionzero/"],
  WA: ["https://www.seattle.gov/transportation/projects-and-programs/safety-first/vision-zero", "https://catalog.data.gov/dataset/vision-zero-high-injury-network-score", "https://seattlecitygis.maps.arcgis.com/apps/instant/sidebar/index.html?appid=1fe714182b874860b0b822c55171c244", "https://www.psrc.org/our-work/regional-safety-action-plan"],
  DC: ["https://opendata.dc.gov/datasets/high-injury-network-1/about", "https://visionzero.dc.gov/pages/overview"]
};

let currentLang = typeof localStorage !== "undefined"
  ? localStorage.getItem("hinLang") || localStorage.getItem("hinInventoryLang") || localStorage.getItem("hinAuditLang") || "zh"
  : "zh";
const i18n = {
  zh: {
    eyebrow: "High Injury Network Inventory",
    title: "美国 HIN 公开地图",
    intro: "HIN 用于识别交通死亡和重伤事故高度集中的道路，是 Vision Zero 和 SS4A 规划中的常用工具，但具体方法因地区而异。更多详情见",
    auditLink: "核查清单",
    reset: "返回全国",
    exportFiltered: "导出当前 CSV",
    exportAll: "导出全部 CSV",
    searchLabel: "搜索",
    searchPlaceholder: "州、城市、MPO、DOT、链接关键词",
    officialFilter: "官方网站",
    reportFilter: "技术报告",
    dashboardFilter: "仪表盘",
    gisFilter: "GIS 数据",
    all: "全部",
    with: "有",
    without: "未确认",
    metricStates: "州/DC",
    metricCases: "案例",
    metricGis: "有 GIS",
    metricReports: "有报告",
    metricOfficial: "有官网",
    metricDashboard: "有仪表盘",
    stateExamplesLabel: "收录案例",
    stateNotesLabel: "州级说明",
    filterAll: "显示全部案例",
    filterCount: (shown, total) => `当前显示 ${shown} / ${total} 个案例`,
    filterResults: "筛选结果",
    matchedCases: (shown, total) => `${shown} / ${total} 个案例匹配`,
    noMatches: "没有匹配结果",
    noMatchesBody: "换一个城市、州名、机构名或链接关键词试试。",
    nationalTitle: "全国概览",
    nationalSubtitle: "按州和案例首字母排序。",
    nationalNote: "州颜色按已收录公开 HIN 案例数量分级：颜色越深，案例越多；灰色表示没有确认案例。点的颜色仍表示单个案例的资源完整度。",
    nationalReference: "全国参考",
    nationalReferenceBody: "FHWA 和 Vision Zero Network 都把 HIN 作为 Vision Zero / SS4A 中常见的地理优先化工具，但美国没有统一的全国算法。",
    openVisionZeroNetwork: "Vision Zero Network",
    publicCases: (code, count) => `${code} | ${count} 个公开案例链接`,
    method: "方法",
    gis: "GIS",
    dashboardPdf: "仪表盘/PDF",
    cases: "案例",
    noConfirmedLinks: "暂无确认链接",
    noConfirmedLinksBody: "这一轮公开扫描没有确认正式 HIN 网站、GIS 或报告。",
    links: "links",
    official: "官方网站",
    report: "技术报告",
    dashboard: "仪表盘",
    gisData: "GIS 数据",
    missing: "未确认",
    linkCount: (count) => `${count} 个链接`,
    status: {
      Yes: "Yes",
      Partial: "Partial",
      No: "No",
      "Not found": "Not found",
      "Not confirmed": "Not confirmed"
    }
  },
  en: {
    eyebrow: "High Injury Network Inventory",
    title: "U.S. HIN Inventory",
    intro: "High Injury Network (HIN) identifies roadways with a disproportionate concentration of traffic fatalities and serious injuries. It is widely used in Vision Zero and SS4A planning, although methods vary by jurisdiction. See more details in",
    auditLink: "Checklist",
    reset: "Reset U.S.",
    exportFiltered: "Export Current CSV",
    exportAll: "Export All CSV",
    searchLabel: "Search",
    searchPlaceholder: "State, city, MPO, DOT, or link keyword",
    officialFilter: "Official Site",
    reportFilter: "PDF Report",
    dashboardFilter: "Dashboard",
    gisFilter: "GIS Data",
    all: "All",
    with: "Available",
    without: "Unconfirmed",
    metricStates: "States/DC",
    metricCases: "Cases",
    metricGis: "With GIS",
    metricReports: "With Report",
    metricOfficial: "With Website",
    metricDashboard: "With Dashboard",
    stateExamplesLabel: "Included Cases",
    stateNotesLabel: "State Note",
    filterAll: "Showing all cases",
    filterCount: (shown, total) => `Showing ${shown} of ${total} cases`,
    filterResults: "Filter Results",
    matchedCases: (shown, total) => `${shown} of ${total} cases matched`,
    noMatches: "No matches",
    noMatchesBody: "Try another city, state, agency, or link keyword.",
    nationalTitle: "National Overview",
    nationalSubtitle: "Sorted by state and case name.",
    nationalNote: "State colors are scaled by the number of public HIN cases in the inventory: darker states have more cases, and gray means no confirmed case. Point colors still indicate resource completeness for each case.",
    nationalReference: "National Reference",
    nationalReferenceBody: "FHWA and Vision Zero Network both treat HIN as a common geographic prioritization tool for Vision Zero / SS4A work, but there is no single national HIN algorithm.",
    openVisionZeroNetwork: "Vision Zero Network",
    publicCases: (code, count) => `${code} | ${count} public case links`,
    method: "Method",
    gis: "GIS",
    dashboardPdf: "Dashboard/PDF",
    cases: "Cases",
    noConfirmedLinks: "No Confirmed Links",
    noConfirmedLinksBody: "This scan did not confirm an official HIN website, GIS source, or report.",
    links: "links",
    official: "Website",
    report: "Report",
    dashboard: "Dashboard",
    gisData: "GIS Data",
    missing: "Unconfirmed",
    linkCount: (count) => `${count} links`,
    status: {
      Yes: "Yes",
      Partial: "Partial",
      No: "No",
      "Not found": "Not found",
      "Not confirmed": "Not confirmed"
    }
  }
};

function tr(key, ...args) {
  const value = i18n[currentLang][key] ?? i18n.zh[key] ?? key;
  return typeof value === "function" ? value(...args) : value;
}

function statusText(value) {
  return i18n[currentLang].status[value] || value;
}

function linkText(label) {
  const dictionary = {
    zh: {
      Website: "网站",
      PDF: "PDF",
      "Open Data": "开放数据",
      "REST / Query": "REST / 查询",
      "Report / Method": "技术报告",
      Dashboard: "Dashboard",
      StoryMap: "StoryMap"
    },
    en: {
      Website: "Website",
      PDF: "PDF",
      "Open Data": "Open Data",
      "REST / Query": "REST / Query",
      "Report / Method": "Report",
      Dashboard: "Dashboard",
      StoryMap: "StoryMap"
    }
  };
  return dictionary[currentLang][label] || label;
}

function escapeAttr(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[char]);
}

function applyLanguage() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    if (node.dataset.i18n === "intro") return;
    node.textContent = tr(node.dataset.i18n);
  });
  const intro = document.querySelector("[data-i18n='intro']");
  if (intro) {
    intro.innerHTML = `${tr("intro")} <a href="https://visionzeronetwork.org/hin-for-the-win/" target="_blank" rel="noreferrer">${tr("openVisionZeroNetwork")}</a>.`;
  }
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = tr(node.dataset.i18nPlaceholder);
  });
  document.getElementById("langZh")?.classList.toggle("active", currentLang === "zh");
  document.getElementById("langEn")?.classList.toggle("active", currentLang === "en");
}

function rerenderDetailForSelection() {
  if (selectedGroup) {
    const group = cityGroups.find((item) => groupKey(item) === selectedGroup);
    if (group) return showResourceGroup(group);
  }
  if (selectedState) return showState(selectedState);
  return showFilterResults();
}

const stateNameByCode = Object.fromEntries(states.map((state) => [state.code, state.name]));
const stateFipsToCode = {
  "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA", "08": "CO", "09": "CT", "10": "DE",
  "11": "DC", "12": "FL", "13": "GA", "15": "HI", "16": "ID", "17": "IL", "18": "IN", "19": "IA",
  "20": "KS", "21": "KY", "22": "LA", "23": "ME", "24": "MD", "25": "MA", "26": "MI", "27": "MN",
  "28": "MS", "29": "MO", "30": "MT", "31": "NE", "32": "NV", "33": "NH", "34": "NJ", "35": "NM",
  "36": "NY", "37": "NC", "38": "ND", "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI",
  "45": "SC", "46": "SD", "47": "TN", "48": "TX", "49": "UT", "50": "VT", "51": "VA", "53": "WA",
  "54": "WV", "55": "WI", "56": "WY"
};
let selectedState = null;
let selectedGroup = null;
let mapScale = 1;
let mapCenter = { lon: -96, lat: 38 };

const stateCenters = {
  AL: [-86.8, 32.8], AK: [-150, 64], AZ: [-111.7, 34.2], AR: [-92.4, 35.1],
  CA: [-119.5, 37.2], CO: [-105.5, 39], CT: [-72.7, 41.6], DE: [-75.5, 39],
  FL: [-82.4, 28.5], GA: [-83.4, 32.7], HI: [-157.5, 20.8], ID: [-114.4, 44.3],
  IL: [-89.2, 40], IN: [-86.1, 40], IA: [-93.5, 42], KS: [-98.2, 38.5],
  KY: [-84.8, 37.8], LA: [-91.9, 30.9], ME: [-69.2, 45.2], MD: [-76.7, 39],
  MA: [-71.8, 42.2], MI: [-85.4, 44.3], MN: [-94.3, 46.3], MS: [-89.7, 32.7],
  MO: [-92.5, 38.5], MT: [-110.4, 47], NE: [-99.7, 41.5], NV: [-117, 39.2],
  NH: [-71.6, 43.7], NJ: [-74.5, 40.1], NM: [-106.1, 34.5], NY: [-75.5, 43],
  NC: [-79, 35.5], ND: [-100.5, 47.5], OH: [-82.8, 40.4], OK: [-97.5, 35.6],
  OR: [-120.5, 44], PA: [-77.7, 40.8], RI: [-71.5, 41.7], SC: [-80.9, 33.8],
  SD: [-100, 44.4], TN: [-86.4, 35.8], TX: [-99.4, 31], UT: [-111.7, 39.3],
  VT: [-72.7, 44], VA: [-78.7, 37.6], WA: [-120.5, 47.4], WV: [-80.6, 38.6],
  WI: [-89.8, 44.5], WY: [-107.6, 43], DC: [-77.04, 38.9]
};

function statusClass(value) {
  return value.toLowerCase().replace(/\s+/g, "-");
}

function groupLinkFlags(group) {
  return {
    official: group.links.official.length > 0,
    report: group.links.report.length > 0,
    dashboard: group.links.dashboard.length > 0,
    gis: group.links.gis.length > 0
  };
}

function groupPublicTier(group) {
  const flags = groupLinkFlags(group);
  if (flags.official && flags.report && flags.gis) return 4;
  if (flags.official && flags.gis) return 3;
  if (flags.official && flags.report) return 2;
  if (flags.official || flags.report || flags.dashboard || flags.gis) return 1;
  return 0;
}

function stateScore(state) {
  const groups = cityGroups.filter((group) => group.state === state.code);
  const count = groups.length;
  if (count >= 8) return 4;
  if (count >= 4) return 3;
  if (count >= 2) return 2;
  if (count === 1) return 1;
  return 0;
}

function stateCaseCount(state) {
  return cityGroups.filter((group) => group.state === state.code).length;
}

function markerClass(group) {
  const tier = groupPublicTier(group);
  if (tier >= 4) return "complete";
  if (tier === 3) return "gis-public";
  if (tier === 2) return "method-public";
  return "partial-public";
}

function getFilters() {
  return {
    query: document.getElementById("searchInput").value.trim().toLowerCase(),
    official: document.getElementById("officialFilter").value,
    report: document.getElementById("methodFilter").value,
    dashboard: document.getElementById("dashboardFilter").value,
    gisData: document.getElementById("gisFilter").value
  };
}

function linkFilterOk(links, value) {
  if (value === "all") return true;
  if (value === "with") return links.length > 0;
  return links.length === 0;
}

function groupSearchText(group) {
  const state = states.find((item) => item.code === group.state);
  const linksText = Object.values(group.links)
    .flat()
    .map((link) => `${link.label} ${link.url}`)
    .join(" ");
  return `${group.state} ${state?.name || ""} ${group.place} ${group.method} ${group.gis} ${group.notes.join(" ")} ${linksText}`.toLowerCase();
}

function matchesState(state, filters) {
  const related = cityGroups.filter((group) => group.state === state.code);
  const stateText = `${state.code} ${state.name} ${state.examples} ${state.method} ${state.gis} ${state.dashboard} ${state.notes}`.toLowerCase();
  const queryOk = !filters.query || stateText.includes(filters.query) || related.some((group) => groupSearchText(group).includes(filters.query));
  const officialOk = filters.official === "all" || related.some((group) => linkFilterOk(group.links.official, filters.official));
  const reportOk = filters.report === "all" || related.some((group) => linkFilterOk(group.links.report, filters.report));
  const dashboardOk = filters.dashboard === "all" || related.some((group) => linkFilterOk(group.links.dashboard, filters.dashboard));
  const gisOk = filters.gisData === "all" || related.some((group) => linkFilterOk(group.links.gis, filters.gisData));
  const stateOk = !selectedState || state.code === selectedState;
  return queryOk && officialOk && reportOk && dashboardOk && gisOk && stateOk;
}

function renderMetrics() {
  const filters = getFilters();
  const matchedGroups = cityGroups.filter((group) => matchesMarker(group, filters));
  document.getElementById("metricStates").textContent = new Set(matchedGroups.map((group) => group.state)).size;
  document.getElementById("metricResources").textContent = matchedGroups.length;
  document.getElementById("metricGis").textContent = matchedGroups.filter((group) => group.links.gis.length).length;
  document.getElementById("metricMethod").textContent = matchedGroups.filter((group) => group.links.report.length).length;
  const summary = document.getElementById("filterSummary");
  if (summary) {
    const hasFilter = hasActiveFilter(filters);
    summary.textContent = hasFilter ? tr("filterCount", matchedGroups.length, cityGroups.length) : tr("filterAll");
  }
}

let leafletMap;
let stateLayer;
let markerLayer;
let plainMarkerLayer;
const stateBounds = new Map();
const groupMarkers = new Map();
const clusterGroupMarkers = new Map();
const plainGroupMarkers = new Map();
let selectedStateLayer = null;

function renderMap() {
  leafletMap = L.map("map", {
    zoomControl: true,
    scrollWheelZoom: true,
    worldCopyJump: false
  }).setView([39.5, -98.35], 4);

  leafletMap.createPane("statesPane");
  leafletMap.createPane("hinMarkersPane");
  leafletMap.getPane("statesPane").style.zIndex = 360;
  leafletMap.getPane("hinMarkersPane").style.zIndex = 680;

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 14,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(leafletMap);

  markerLayer = L.markerClusterGroup({
    pane: "hinMarkersPane",
    showCoverageOnHover: false,
    zoomToBoundsOnClick: false,
    removeOutsideVisibleBounds: false,
    spiderfyOnMaxZoom: true,
    spiderfyOnEveryZoom: true,
    spiderfyDistanceMultiplier: 1.35,
    disableClusteringAtZoom: 13,
    maxClusterRadius: 34,
    iconCreateFunction: (cluster) => {
      const count = cluster.getChildCount();
      return L.divIcon({
        html: `<span>${count}</span>`,
        className: "hin-cluster",
        iconSize: L.point(34, 34)
      });
    }
  }).addTo(leafletMap);
  plainMarkerLayer = L.layerGroup();
  markerLayer.on("clusterclick", (event) => {
    L.DomEvent.stop(event);
    const bounds = event.layer.getBounds();
    if (!bounds.isValid()) return;
    leafletMap.once("zoomend moveend", () => window.setTimeout(refreshMarkerLayer, 80));
    if (bounds.getNorthEast().equals(bounds.getSouthWest())) {
      leafletMap.flyTo(bounds.getCenter(), Math.max(leafletMap.getZoom() + 2, 11), { duration: 0.35 });
      return;
    }
    leafletMap.fitBounds(bounds.pad(0.34), { animate: true, duration: 0.35, maxZoom: 11 });
  });
  leafletMap.on("zoomend moveend", () => {
    window.requestAnimationFrame(refreshMarkerLayer);
  });
  loadStatePolygons();
  renderMarkers();
}

function refreshMarkerLayer() {
  if (!leafletMap || !markerLayer) return;
  leafletMap.invalidateSize({ pan: false });
  syncMarkerLayerMode();
  markerLayer.refreshClusters?.();
  markerLayer.eachLayer((layer) => layer.update?.());
  plainMarkerLayer?.eachLayer((layer) => layer.update?.());
  markerLayer.bringToFront();
  plainMarkerLayer?.bringToFront?.();
}

function shouldUsePlainMarkerLayer() {
  return leafletMap && leafletMap.getZoom() >= 8;
}

function syncMarkerLayerMode() {
  if (!leafletMap || !markerLayer || !plainMarkerLayer) return;
  if (shouldUsePlainMarkerLayer()) {
    if (leafletMap.hasLayer(markerLayer)) leafletMap.removeLayer(markerLayer);
    if (!leafletMap.hasLayer(plainMarkerLayer)) plainMarkerLayer.addTo(leafletMap);
    plainMarkerLayer.eachLayer((layer) => layer.update?.());
    return;
  }
  if (leafletMap.hasLayer(plainMarkerLayer)) leafletMap.removeLayer(plainMarkerLayer);
  if (!leafletMap.hasLayer(markerLayer)) markerLayer.addTo(leafletMap);
  markerLayer.refreshClusters?.();
}

function loadStatePolygons() {
  fetch("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json")
    .then((response) => response.json())
    .then((topology) => {
      const geojson = topojson.feature(topology, topology.objects.states);
      stateLayer = L.geoJSON(geojson, {
        style: stateStyle,
        onEachFeature: (feature, layer) => {
          const code = stateCodeFromFeature(feature);
          if (!code) return;
          stateBounds.set(code, layer.getBounds());
          layer.on({
            click: () => selectStateOnMap(code),
            mouseover: () => {
              if (layer !== selectedStateLayer) layer.setStyle({ weight: 1.6, color: "#ffffff", fillOpacity: 0.38 });
            },
            mouseout: () => {
              if (layer !== selectedStateLayer) stateLayer.resetStyle(layer);
            }
          });
          layer._hinStateCode = code;
          layer.bindTooltip(stateNameByCode[code] || code, { sticky: true });
        }
      }).addTo(leafletMap);
      stateLayer.bringToBack();
      markerLayer.bringToFront();
    })
    .catch(() => {
      // Markers still provide full access if the boundary GeoJSON cannot load.
    });
}

function stateCodeFromFeature(feature) {
  const fips = String(feature.id || feature.properties?.id || "").padStart(2, "0");
  if (stateFipsToCode[fips]) return stateFipsToCode[fips];
  const name = feature.properties?.name || feature.properties?.NAME;
  return states.find((state) => state.name === name)?.code;
}

function stateStyle(feature) {
  const code = stateCodeFromFeature(feature);
  const state = states.find((item) => item.code === code);
  const colors = ["#d7dce3", "#f3d8a6", "#8fcf9f", "#3aa9ad", "#0b6b78"];
  const filters = typeof document !== "undefined" ? getFilters() : { query: "", official: "all", report: "all", dashboard: "all", gisData: "all" };
  const matched = state ? matchesState(state, filters) : false;
  return {
    color: matched ? "#ffffff" : "rgba(255, 255, 255, 0.7)",
    weight: matched ? 0.8 : 0.45,
    fillColor: matched ? colors[stateScore(state)] : "#d7dce3",
    fillOpacity: matched ? 0.24 : 0.08,
    pane: "statesPane"
  };
}

function renderMarkers() {
  markerLayer.clearLayers();
  plainMarkerLayer.clearLayers();
  groupMarkers.clear();
  clusterGroupMarkers.clear();
  plainGroupMarkers.clear();
  const filters = getFilters();
  const matchedGroups = cityGroups.filter((group) => matchesMarker(group, filters));
  const coordinateCounts = new Map();
  matchedGroups.forEach((group) => {
    const key = coordinateKey(group);
    coordinateCounts.set(key, (coordinateCounts.get(key) || 0) + 1);
  });
  const coordinateIndexes = new Map();
  matchedGroups.forEach((group) => {
    const key = coordinateKey(group);
    const index = coordinateIndexes.get(key) || 0;
    coordinateIndexes.set(key, index + 1);
    const clusterMarker = createGroupMarker(group, [group.lat, group.lon]);
    const plainMarker = createGroupMarker(group, offsetLatLng(group, index, coordinateCounts.get(key)));
    const keyName = groupKey(group);
    clusterGroupMarkers.set(keyName, clusterMarker);
    plainGroupMarkers.set(keyName, plainMarker);
    groupMarkers.set(keyName, plainMarker);
    markerLayer.addLayer(clusterMarker);
    plainMarkerLayer.addLayer(plainMarker);
  });
  syncMarkerLayerMode();
}

function createGroupMarker(group, latLng) {
  const marker = L.marker(latLng, {
    pane: "hinMarkersPane",
    icon: L.divIcon({
      className: `hin-point ${markerClass(group)}`,
      html: "",
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    })
  });
  marker.on("click", () => openGroupOnMap(group, marker));
  marker.bindTooltip(`${group.place}, ${group.state}`, { direction: "top" });
  return marker;
}

function coordinateKey(group) {
  return `${group.lat.toFixed(4)}|${group.lon.toFixed(4)}`;
}

function offsetLatLng(group, index, total) {
  if (total <= 1) return [group.lat, group.lon];
  const radius = 0.0035;
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return [
    group.lat + Math.sin(angle) * radius,
    group.lon + Math.cos(angle) * radius
  ];
}

function groupKey(group) {
  return `${group.state}|${group.place}`;
}

function openGroupOnMap(group, marker = groupMarkers.get(groupKey(group))) {
  selectedState = group.state;
  selectedGroup = groupKey(group);
  renderAll();
  showResourceGroup(group);
  if (!leafletMap) return;
  const targetZoom = Math.max(leafletMap.getZoom(), 11);
  leafletMap.flyTo([group.lat, group.lon], targetZoom, { duration: 0.45 });
  const openPopup = () => {
    refreshMarkerLayer();
    const activeMarker = plainGroupMarkers.get(groupKey(group)) || groupMarkers.get(groupKey(group)) || marker;
    if (!activeMarker) return;
    activeMarker.bindPopup(resourcePopupHtml(group), { maxWidth: 380 });
    activeMarker.openPopup();
    activeMarker.bringToFront?.();
  };
  window.setTimeout(openPopup, 520);
}

function resourcePopupHtml(group) {
  return `
    <div class="map-popup">
      <h3>${group.place}</h3>
      <p class="popup-subtitle">${stateNameByCode[group.state]} | ${tr("method")} ${statusText(group.method)} | ${tr("gis")} ${statusText(group.gis)}</p>
      <div class="popup-grid">
        ${popupRow(tr("official"), "popup-official", group.links.official)}
        ${popupRow(tr("report"), "popup-report", group.links.report)}
        ${popupRow(tr("dashboard"), "popup-dashboard", group.links.dashboard)}
        ${popupRow(tr("gisData"), "popup-gis", group.links.gis)}
      </div>
    </div>`;
}

function popupRow(title, className, links) {
  if (!links.length) return `<div class="popup-row"><span>${title}</span><em>${tr("missing")}</em></div>`;
  if (links.length === 1) {
    return `<div class="popup-row"><span>${title}</span><a class="${className}" href="${links[0].url}" target="_blank" rel="noreferrer">${linkText(links[0].label)}</a></div>`;
  }
  return `
    <div class="popup-row">
      <span>${title}</span>
      <details>
        <summary class="${className}">${tr("linkCount", links.length)}</summary>
        <div>${links.map((link) => `<a class="${className}" href="${link.url}" target="_blank" rel="noreferrer">${linkText(link.label)}</a>`).join("")}</div>
      </details>
    </div>`;
}

function selectStateOnMap(code) {
  selectedState = code;
  selectedGroup = null;
  highlightState(code);
  focusState(code);
  renderAll();
  showState(code);
  if (leafletMap) leafletMap.closePopup();
}

function highlightState(code) {
  if (!stateLayer) return;
  if (selectedStateLayer) stateLayer.resetStyle(selectedStateLayer);
  selectedStateLayer = null;
  stateLayer.eachLayer((layer) => {
    if (layer._hinStateCode !== code) return;
    selectedStateLayer = layer;
    const baseStyle = stateStyle(layer.feature);
    layer.setStyle({
      color: "#ffffff",
      weight: 2.6,
      fillColor: baseStyle.fillColor,
      fillOpacity: 0.34
    });
    layer.bringToBack();
  });
  groupMarkers.forEach((marker) => marker.bringToFront?.());
}

window.selectHinState = selectStateOnMap;

function focusState(code) {
  const bounds = stateBounds.get(code);
  if (bounds) {
    leafletMap.fitBounds(bounds.pad(0.12), { animate: true, duration: 0.55 });
    return;
  }
  const center = stateCenters[code];
  if (center) leafletMap.flyTo([center[1], center[0]], 6, { duration: 0.55 });
}

function focusPoint(lon, lat, scale = 8) {
  if (leafletMap) leafletMap.flyTo([lat, lon], scale, { duration: 0.45 });
}

function resetMapView() {
  selectedState = null;
  selectedGroup = null;
  if (selectedStateLayer && stateLayer) stateLayer.resetStyle(selectedStateLayer);
  selectedStateLayer = null;
  document.getElementById("searchInput").value = "";
  document.getElementById("officialFilter").value = "all";
  document.getElementById("methodFilter").value = "all";
  document.getElementById("dashboardFilter").value = "all";
  document.getElementById("gisFilter").value = "all";
  if (leafletMap) leafletMap.flyTo([39.5, -98.35], 4, { duration: 0.45 });
  renderAll();
  renderDetailDefault();
}

function matchesCase(group, filters) {
  const haystack = groupSearchText(group);
  const queryOk = !filters.query || haystack.includes(filters.query);
  const officialOk = linkFilterOk(group.links.official, filters.official);
  const reportOk = linkFilterOk(group.links.report, filters.report);
  const dashboardOk = linkFilterOk(group.links.dashboard, filters.dashboard);
  const gisOk = linkFilterOk(group.links.gis, filters.gisData);
  const stateOk = !selectedState || group.state === selectedState;
  return queryOk && officialOk && reportOk && dashboardOk && gisOk && stateOk;
}

function matchesMarker(group, filters) {
  const haystack = groupSearchText(group);
  const queryOk = !filters.query || haystack.includes(filters.query);
  const officialOk = linkFilterOk(group.links.official, filters.official);
  const reportOk = linkFilterOk(group.links.report, filters.report);
  const dashboardOk = linkFilterOk(group.links.dashboard, filters.dashboard);
  const gisOk = linkFilterOk(group.links.gis, filters.gisData);
  return queryOk && officialOk && reportOk && dashboardOk && gisOk;
}

function showFilterResults() {
  const filters = getFilters();
  const matched = sortGroups(cityGroups.filter((group) => matchesMarker(group, filters)));
  const hasFilter = hasActiveFilter(filters);
  if (!hasFilter) return renderDetailDefault();
  document.getElementById("detailTitle").textContent = tr("filterResults");
  document.getElementById("detailSubtitle").textContent = tr("matchedCases", matched.length, cityGroups.length);
  document.getElementById("detailContent").innerHTML = `
    <div class="resource-list">
      ${matched.length ? matched.slice(0, 30).map(resourceGroupCard).join("") : `<div class="resource-card"><h3>${tr("noMatches")}</h3><p>${tr("noMatchesBody")}</p></div>`}
    </div>`;
}

function hasActiveFilter(filters) {
  return Boolean(
    filters.query ||
      filters.official !== "all" ||
      filters.report !== "all" ||
      filters.dashboard !== "all" ||
      filters.gisData !== "all"
  );
}

function renderDetailDefault() {
  document.getElementById("detailTitle").textContent = tr("nationalTitle");
  document.getElementById("detailSubtitle").textContent = tr("nationalSubtitle");
  const stateGroups = sortedStatesWithCases();
  document.getElementById("detailContent").innerHTML = `
    <div class="resource-list">
      ${stateGroups.map(nationalStateCard).join("")}
    </div>`;
}

function sortedStatesWithCases() {
  return states
    .map((state) => ({
      state,
      groups: sortGroups(cityGroups.filter((group) => group.state === state.code))
    }))
    .filter((entry) => entry.groups.length)
    .sort((a, b) => a.state.name.localeCompare(b.state.name, currentLang === "zh" ? "zh-Hans" : "en", { sensitivity: "base" }));
}

function nationalStateCard(entry) {
  const tierClass = `tier-${stateScore(entry.state)}`;
  return `
    <section class="state-index-card ${tierClass}">
      <button class="state-index-title" type="button" data-state-code="${escapeAttr(entry.state.code)}">
        <span>${entry.state.name}</span>
        <em>${entry.state.code} | ${entry.groups.length}</em>
      </button>
      <div class="state-case-index">
        ${entry.groups.map((group) => `<button class="${tierClass}" type="button" data-group-key="${escapeAttr(groupKey(group))}">${group.place}</button>`).join("")}
      </div>
    </section>`;
}

function showState(code) {
  const state = states.find((item) => item.code === code);
  if (!state) return renderDetailDefault();
  const related = sortGroups(cityGroups.filter((group) => group.state === code));
  const counts = resourceCounts(related);
  document.getElementById("detailTitle").textContent = state.name;
  document.getElementById("detailSubtitle").textContent = tr("publicCases", state.code, related.length);
  document.getElementById("detailContent").innerHTML = `
    <div class="resource-count-row">
      <span class="count-official"><strong>${counts.official}</strong>${tr("metricOfficial")}</span>
      <span class="count-report"><strong>${counts.report}</strong>${tr("metricReports")}</span>
      <span class="count-dashboard"><strong>${counts.dashboard}</strong>${tr("metricDashboard")}</span>
      <span class="count-gis"><strong>${counts.gis}</strong>${tr("metricGis")}</span>
    </div>
    <div class="resource-list">
      ${related.length ? related.map(resourceGroupCard).join("") : `<div class="resource-card"><h3>${tr("noConfirmedLinks")}</h3><p>${tr("noConfirmedLinksBody")}</p></div>`}
    </div>`;
}

function showResourceGroup(group) {
  document.getElementById("detailTitle").innerHTML = `<button class="state-return-button title-return-button" type="button" data-state-code="${escapeAttr(group.state)}">${stateNameByCode[group.state]}</button>`;
  document.getElementById("detailSubtitle").textContent = `${group.state} | ${group.place}`;
  document.getElementById("detailContent").innerHTML = `
    <div class="resource-count-row">
      <span class="count-official"><strong>${group.links.official.length}</strong>${tr("metricOfficial")}</span>
      <span class="count-report"><strong>${group.links.report.length}</strong>${tr("metricReports")}</span>
      <span class="count-dashboard"><strong>${group.links.dashboard.length}</strong>${tr("metricDashboard")}</span>
      <span class="count-gis"><strong>${group.links.gis.length}</strong>${tr("metricGis")}</span>
    </div>
    <div class="resource-list">${resourceGroupCard(group)}</div>`;
}

function resourceCounts(groups) {
  return {
    official: groups.filter((group) => group.links.official.length).length,
    report: groups.filter((group) => group.links.report.length).length,
    dashboard: groups.filter((group) => group.links.dashboard.length).length,
    gis: groups.filter((group) => group.links.gis.length).length
  };
}

function sortGroups(groups) {
  return [...groups].sort((a, b) => a.place.localeCompare(b.place, currentLang === "zh" ? "zh-Hans" : "en", { sensitivity: "base" }));
}

function sortGroupsByState(groups) {
  return [...groups].sort((a, b) => {
    const stateCompare = (stateNameByCode[a.state] || a.state).localeCompare(stateNameByCode[b.state] || b.state, currentLang === "zh" ? "zh-Hans" : "en", { sensitivity: "base" });
    return stateCompare || a.place.localeCompare(b.place, currentLang === "zh" ? "zh-Hans" : "en", { sensitivity: "base" });
  });
}

function resourceGroupCard(group) {
  const noteHtml = group.notes.length
    ? `<p class="case-summary">${firstSentence(group.notes[0])}</p>`
    : "";
  const key = escapeAttr(groupKey(group));
  return `
    <div class="resource-card interactive-card" data-group-key="${key}" role="button" tabindex="0">
      <div class="resource-card-head">
        <h3>${group.place}</h3>
      </div>
      ${noteHtml}
      <div class="resource-matrix">
        ${categoryButton(tr("official"), "official-link", group.links.official)}
        ${categoryButton(tr("report"), "report-link", group.links.report)}
        ${categoryButton(tr("dashboard"), "dashboard-link", group.links.dashboard)}
        ${categoryButton(tr("gisData"), "gis-link", group.links.gis)}
      </div>
    </div>`;
}

function firstSentence(value) {
  const text = String(value || "").trim();
  const match = text.match(/^(.+?[.!?。！？])(?:\s|$)/);
  return match ? match[1] : text;
}

function categoryButton(title, className, links) {
  if (!links.length) {
    return `<span class="resource-button missing">${title}</span>`;
  }
  if (links.length === 1) {
    return `<a class="resource-button ${className}" href="${links[0].url}" target="_blank" rel="noreferrer">${title}</a>`;
  }
  return `
      <details class="resource-button link-menu ${className}">
        <summary>${title}</summary>
        <div>
          ${links.map((link) => `<a href="${link.url}" target="_blank" rel="noreferrer">${linkText(link.label)}</a>`).join("")}
        </div>
      </details>`;
}

function renderAll() {
  renderMarkers();
  renderMetrics();
  if (stateLayer) stateLayer.setStyle(stateStyle);
}

function csvEscape(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function csvJoinLinks(links) {
  return links.map((link) => link.url).join(" | ");
}

function groupToCsvRow(group) {
  const state = states.find((item) => item.code === group.state);
  return [
    group.state,
    state?.name || "",
    group.place,
    group.lat,
    group.lon,
    group.links.official.length,
    group.links.report.length,
    group.links.dashboard.length,
    group.links.gis.length,
    csvJoinLinks(group.links.official),
    csvJoinLinks(group.links.report),
    csvJoinLinks(group.links.dashboard),
    csvJoinLinks(group.links.gis),
    group.notes.join(" | ")
  ];
}

function downloadCsv(groups, filenamePrefix) {
  const headers = [
    "state_code",
    "state_name",
    "case",
    "latitude",
    "longitude",
    "official_count",
    "report_count",
    "dashboard_count",
    "gis_count",
    "official_urls",
    "report_urls",
    "dashboard_urls",
    "gis_urls",
    "notes"
  ];
  const rows = [headers, ...sortGroupsByState(groups).map(groupToCsvRow)];
  const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\r\n");
  const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${filenamePrefix}-${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

function exportFilteredCsv() {
  const filters = getFilters();
  downloadCsv(cityGroups.filter((group) => matchesMarker(group, filters)), "hin-filtered-cases");
}

function exportAllCsv() {
  downloadCsv(cityGroups, "hin-all-cases");
}

function clearMapSelection() {
  selectedState = null;
  selectedGroup = null;
  if (selectedStateLayer && stateLayer) stateLayer.resetStyle(selectedStateLayer);
  selectedStateLayer = null;
}

function openGroupFromCard(card) {
  const key = card?.dataset?.groupKey;
  openGroupFromKey(key);
}

function openGroupFromKey(key) {
  if (!key) return;
  const group = cityGroups.find((item) => groupKey(item) === key);
  if (group) openGroupOnMap(group);
}

document.getElementById("detailContent").addEventListener("click", (event) => {
  const stateButton = event.target.closest(".state-index-title[data-state-code]");
  if (stateButton) {
    selectStateOnMap(stateButton.dataset.stateCode);
    return;
  }
  const indexCaseButton = event.target.closest(".state-case-index button[data-group-key]");
  if (indexCaseButton) {
    openGroupFromKey(indexCaseButton.dataset.groupKey);
    return;
  }
  if (event.target.closest("a, details, summary")) return;
  const card = event.target.closest(".interactive-card[data-group-key]");
  openGroupFromCard(card);
});

document.getElementById("detailContent").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const stateButton = event.target.closest(".state-index-title[data-state-code]");
  if (stateButton) {
    event.preventDefault();
    selectStateOnMap(stateButton.dataset.stateCode);
    return;
  }
  const indexCaseButton = event.target.closest(".state-case-index button[data-group-key]");
  if (indexCaseButton) {
    event.preventDefault();
    openGroupFromKey(indexCaseButton.dataset.groupKey);
    return;
  }
  const card = event.target.closest(".interactive-card[data-group-key]");
  if (!card) return;
  event.preventDefault();
  openGroupFromCard(card);
});

document.getElementById("detailSubtitle").addEventListener("click", (event) => {
  const button = event.target.closest(".state-return-button[data-state-code]");
  if (button) selectStateOnMap(button.dataset.stateCode);
});

document.getElementById("detailTitle").addEventListener("click", (event) => {
  const button = event.target.closest(".state-return-button[data-state-code]");
  if (button) selectStateOnMap(button.dataset.stateCode);
});

document.getElementById("searchInput").addEventListener("input", () => {
  clearMapSelection();
  renderAll();
  showFilterResults();
});
document.getElementById("officialFilter").addEventListener("change", () => {
  clearMapSelection();
  renderAll();
  showFilterResults();
});
document.getElementById("methodFilter").addEventListener("change", () => {
  clearMapSelection();
  renderAll();
  showFilterResults();
});
document.getElementById("dashboardFilter").addEventListener("change", () => {
  clearMapSelection();
  renderAll();
  showFilterResults();
});
document.getElementById("gisFilter").addEventListener("change", () => {
  clearMapSelection();
  renderAll();
  showFilterResults();
});
document.getElementById("resetMapButton").addEventListener("click", resetMapView);
document.getElementById("exportFilteredCsv").addEventListener("click", exportFilteredCsv);
document.getElementById("exportAllCsv").addEventListener("click", exportAllCsv);
document.getElementById("langZh").addEventListener("click", () => {
  currentLang = "zh";
  localStorage.setItem("hinLang", currentLang);
  localStorage.setItem("hinInventoryLang", currentLang);
  applyLanguage();
  renderMetrics();
  rerenderDetailForSelection();
});
document.getElementById("langEn").addEventListener("click", () => {
  currentLang = "en";
  localStorage.setItem("hinLang", currentLang);
  localStorage.setItem("hinInventoryLang", currentLang);
  applyLanguage();
  renderMetrics();
  rerenderDetailForSelection();
});

applyLanguage();
renderMetrics();
renderMap();
renderAll();
renderDetailDefault();
