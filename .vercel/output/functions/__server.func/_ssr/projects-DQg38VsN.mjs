//#region node_modules/.nitro/vite/services/ssr/assets/projects-DQg38VsN.js
var PROJECT_IMAGES = {
	"high-rise-apartment": {
		cover: "/assets/hrc-mFX8i5oX.jpg",
		drawings: [
			{
				src: "/assets/hr%20ground-BUIaXAtX.jpg",
				caption: "High Rise Apartment — Ground floor plan"
			},
			{
				src: "/assets/hrfirst-n4gqHAGP.jpg",
				caption: "High Rise Apartment — First floor plan"
			},
			{
				src: "/assets/hrsecond-BVvlRLBE.jpg",
				caption: "High Rise Apartment — Second floor plan"
			}
		]
	},
	"community-center": {
		cover: "/assets/community%20cover-CmfJClJ6.jpg",
		drawings: [
			{
				src: "/assets/com-GROUND-D8NjT3pR.jpg",
				caption: "Community Center — Ground floor plan"
			},
			{
				src: "/assets/com%20Floor%20Plan%20-%20FIRST-B-xJf96-.jpg",
				caption: "Community Center — First floor plan"
			},
			{
				src: "/assets/com%20Floor%20Plan%20-%20SECOND-pSbc8dwI.jpg",
				caption: "Community Center — Second floor plan"
			}
		]
	},
	"diary-and-farm-industry": {
		cover: "/assets/diary%20cover-3x4Toccy.jpg",
		drawings: [
			{
				src: "/assets/diary%20ground-DtT5jfia.png",
				caption: "Diary and Farm Industry — Ground floor plan"
			},
			{
				src: "/assets/diary%20site%20plan-CeSZnijK.png",
				caption: "Diary and Farm Industry — Site Plan"
			},
			{
				src: "/assets/diary%20elivation-C1dV5y2d.png",
				caption: "Diary and Farm Industry — Elivation"
			}
		]
	},
	hospital: {
		cover: "/assets/hos%20cover-DR7gFs3k.png",
		drawings: [
			{
				src: "/assets/hos%20rend-Del7R20B.jpg",
				caption: "Hospital — Render"
			},
			{
				src: "/assets/hos%20site%20plan-62PmgzER.png",
				caption: "Hospital — Site plan"
			},
			{
				src: "/assets/hos%20collected-DOvTnmWG.png",
				caption: "Hospital — Site development"
			}
		]
	},
	mesjid: {
		cover: "/assets/mesjid%20cover-CcodLk7L.png",
		drawings: [
			{
				src: "/assets/ground-l5fET2dM.jpg",
				caption: "Mesjid — Ground floor plan"
			},
			{
				src: "/assets/mesjid%20sec-D-qRxGyD.png",
				caption: "Mesjid — Section A–A"
			},
			{
				src: "/assets/mesjid%20explo-JjM8N8JI.png",
				caption: "Mesjid — Exploded axonometric"
			}
		]
	}
};
var CATEGORIES = [
	"Diary and Farm Industry",
	"Community Center",
	"High Rise Apartment",
	"Hospital",
	"Mesjid"
];
var PROJECTS = [
	{
		slug: "diary-and-farm-industry",
		title: "Diary and Farm Industry",
		year: "2024",
		category: "Diary and Farm Industry",
		summary: "A working dairy and farm complex for production, storage, and animal care.",
		cover: PROJECT_IMAGES["diary-and-farm-industry"].cover,
		coverOrientation: "landscape",
		location: "Woldia, Ethiopia",
		typology: "Agriculture / Industry",
		software: ["Revit", "SketchUp"],
		statement: ["A dairy and farm complex laid out as a working sequence: animals, processing, and storage each have their own yard and roof.", "North light and simple framed sheds keep the buildings practical while the yards stay open for movement and loading."],
		drawings: PROJECT_IMAGES["diary-and-farm-industry"].drawings
	},
	{
		slug: "community-center",
		title: "Community Center",
		year: "2024",
		category: "Community Center",
		summary: "A low courtyard hall where a library, clinic and assembly room share one roof.",
		cover: PROJECT_IMAGES["community-center"].cover,
		coverOrientation: "landscape",
		location: "Woldia, Ethiopia",
		typology: "Civic / Assembly",
		software: [
			"AutoCAD",
			"Revit",
			"Lumion"
		],
		statement: ["Three single-storey volumes — library, clinic and assembly hall — wrap a shaded gravel court that doubles as an outdoor classroom and gathering ground.", "Walls of local stone and lime render keep the interiors cool; deep overhangs and high clerestories pull daylight deep into the plan without glare."],
		drawings: PROJECT_IMAGES["community-center"].drawings
	},
	{
		slug: "high-rise-apartment",
		title: "High Rise Apartment",
		year: "2025",
		category: "High Rise Apartment",
		summary: "A tall residential tower organised around shared cores and private outdoor rooms.",
		cover: PROJECT_IMAGES["high-rise-apartment"].cover,
		coverOrientation: "landscape",
		location: "Woldia, Ethiopia",
		typology: "Multi-family housing",
		software: ["Revit", "Adobe Photoshop"],
		statement: ["Diploma project exploring density without losing the courtyard: seven storeys step back from the street so upper units gain terraces and the block keeps a human edge on the sidewalk.", "Units cross-ventilate through a central breezeway core; exposed concrete fins and local eucalyptus screens shade the glazed loggias from the western sun."],
		drawings: PROJECT_IMAGES["high-rise-apartment"].drawings
	},
	{
		slug: "hospital ",
		title: "Hospital Landscape",
		year: "2025",
		category: "Hospital",
		summary: "A care building planned around clear circulation for patients, staff, and visitors.",
		cover: PROJECT_IMAGES["hospital"].cover,
		coverOrientation: "portrait",
		location: "Woldia, Ethiopia",
		typology: "Healthcare",
		software: [],
		statement: ["A hospital organised so emergency, outpatient, and inpatient care stay easy to find from the main arrival court.", "Daylight and short walking distances keep wards calm while service routes stay separate from visitor paths."],
		drawings: PROJECT_IMAGES["hospital"].drawings
	},
	{
		slug: "mesjid",
		title: "Mesjid",
		year: "2025",
		category: "Mesjid",
		summary: "A prayer hall and courtyard planned for gathering, quiet, and community use.",
		cover: PROJECT_IMAGES["mesjid"].cover,
		coverOrientation: "portrait",
		location: "Hawasa, Ethiopia",
		typology: "Religious",
		software: [],
		statement: ["A mesjid centred on a prayer hall that opens to a shaded courtyard for arrival, gathering, and ablution.", "The massing stays low and calm, with daylight brought in from above so the hall remains quiet and evenly lit."],
		drawings: PROJECT_IMAGES["mesjid"].drawings
	}
];
var getProject = (slug) => PROJECTS.find((p) => p.slug === slug);
//#endregion
export { PROJECTS as n, getProject as r, CATEGORIES as t };
