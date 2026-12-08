import { mapFolders, moveMifa, parseArchive, visitFolders, type Archive, type MifaFolder } from "./archive";

/** Library saved on localhost and shipped so the published site opens with the same factories. */
const PUBLISHED_ARCHIVE = {
  "folders": [
    {
      "id": "folder-2dnuot",
      "name": "Factory",
      "mifas": [
        {
          "id": "mifa-de7yhq",
          "document": {
            "project": {
              "name": "Inbound example",
              "plant": "Plant",
              "shop": "GA",
              "scenario": "Current",
              "rate": "30",
              "shifts": "2",
              "perDay": "770",
              "diversity": "3 top hats",
              "updated": "02/11/2026"
            },
            "flows": [
              {
                "id": "f-lv",
                "flowNumber": "1",
                "building": "GA",
                "packaging": "LV",
                "supplier": "Supplier",
                "direct": false,
                "dock": "1",
                "transportTruck": "Truck",
                "unloadingBuffer": false,
                "bufferNumber": "",
                "transportToWarehouse": "Forklift",
                "warehouse": "1",
                "kitting": true,
                "kitNumber": "1",
                "transportToKitting": "Forklift",
                "sequencing": false,
                "sequencingNumber": "",
                "transportToSequencing": "",
                "transportKitToLine": "Tugger",
                "transportSeqToLine": "",
                "productionLine": "Line",
                "emptiesFromLine": "Tugger",
                "emptiesFromSequencing": "",
                "emptiesFromKitting": "",
                "emptiesStore": "1",
                "emptiesDock": "2",
                "trigger": "Kanban",
                "system": "WMS"
              },
              {
                "id": "f-sb",
                "flowNumber": "2",
                "building": "GA",
                "packaging": "SB",
                "supplier": "Supplier",
                "direct": false,
                "dock": "1",
                "transportTruck": "Truck",
                "unloadingBuffer": false,
                "bufferNumber": "",
                "transportToWarehouse": "Forklift",
                "warehouse": "2",
                "kitting": false,
                "kitNumber": "",
                "transportToKitting": "",
                "sequencing": true,
                "sequencingNumber": "1",
                "transportToSequencing": "Forklift",
                "transportKitToLine": "",
                "transportSeqToLine": "Tugger",
                "productionLine": "Line",
                "emptiesFromLine": "Tugger",
                "emptiesFromSequencing": "",
                "emptiesFromKitting": "",
                "emptiesStore": "2",
                "emptiesDock": "",
                "trigger": "Call box",
                "system": "WMS"
              }
            ],
            "positions": {
              "line:Line": {
                "x": 2648,
                "y": 8
              },
              "empties:SB:2": {
                "x": 1360,
                "y": 824
              },
              "empties:LV:1": {
                "x": 1256,
                "y": 568
              },
              "emptiesDock:2": {
                "x": 1072,
                "y": 568
              },
              "kitting:LV:1": {
                "x": 1032,
                "y": 408
              },
              "it:WMS": {
                "x": 728,
                "y": 8
              },
              "dock:1": {
                "x": 376,
                "y": 264
              },
              "sequencing:1": {
                "x": 1016,
                "y": 128
              }
            },
            "glyphs": {},
            "marks": [],
            "sizes": {
              "line:Line": {
                "width": 96,
                "height": 1792
              }
            },
            "bends": {
              "link-scy8mv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 285
                },
                "to": {
                  "side": "w",
                  "at": 300
                },
                "corners": [
                  {
                    "x": 319.36,
                    "y": 285
                  },
                  {
                    "x": 319.36,
                    "y": 168
                  }
                ]
              },
              "line:Line>empties:SB:2:empty": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 800.9322564570138
                },
                "to": {
                  "side": "e",
                  "at": 758.9322564570138
                },
                "corners": [
                  {
                    "x": 2207.3466585475885,
                    "y": 800.9322564570138
                  },
                  {
                    "x": 2207.3466585475885,
                    "y": 838.08
                  }
                ]
              },
              "sequencing:1>line:Line:material": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 168
                },
                "to": {
                  "side": "w",
                  "at": 904
                },
                "corners": [
                  {
                    "x": 1711.04,
                    "y": 168
                  },
                  {
                    "x": 1711.04,
                    "y": 296
                  }
                ]
              }
            },
            "strokes": {},
            "links": [],
            "stack": {
              "back": [],
              "front": []
            },
            "icons": {
              "supplier:Supplier>dock:1:material::Truck": {
                "x": 208,
                "y": 248,
                "width": 132,
                "height": 45
              },
              "sequencing:1>line:Line:material::Tugger": {
                "x": 2184,
                "y": 848,
                "width": 72,
                "height": 29.999999999999996
              }
            },
            "poses": {}
          },
          "versions": []
        }
      ]
    },
    {
      "id": "folder-j9qac8",
      "name": "FACTORY KRAGUJEVAC",
      "mifas": [
        {
          "id": "mifa-9b40cb",
          "document": {
            "project": {
              "name": "Untitled MIFA",
              "plant": "",
              "shop": "",
              "scenario": "Current",
              "rate": "",
              "shifts": "",
              "perDay": "",
              "diversity": "",
              "updated": ""
            },
            "flows": [],
            "positions": {},
            "glyphs": {},
            "marks": [],
            "sizes": {},
            "bends": {},
            "strokes": {},
            "links": [],
            "stack": {
              "back": [],
              "front": []
            },
            "icons": {},
            "poses": {}
          },
          "versions": [
            {
              "id": "ver-eiapkk",
              "savedAt": "2026-11-09T08:46:09.432Z",
              "name": "Draft",
              "document": {
                "project": {
                  "name": "Draft",
                  "plant": "",
                  "shop": "",
                  "scenario": "Current",
                  "rate": "",
                  "shifts": "",
                  "perDay": "",
                  "diversity": "",
                  "updated": ""
                },
                "flows": [],
                "positions": {},
                "glyphs": {},
                "marks": [],
                "sizes": {},
                "bends": {},
                "strokes": {},
                "links": [],
                "stack": {
                  "back": [],
                  "front": []
                },
                "icons": {},
                "poses": {}
              }
            },
            {
              "id": "ver-q49jdx",
              "savedAt": "2026-11-09T08:45:53.921Z",
              "name": "Untitled MIFA",
              "document": {
                "project": {
                  "name": "Untitled MIFA",
                  "plant": "",
                  "shop": "",
                  "scenario": "Current",
                  "rate": "",
                  "shifts": "",
                  "perDay": "",
                  "diversity": "",
                  "updated": ""
                },
                "flows": [],
                "positions": {},
                "glyphs": {},
                "marks": [],
                "sizes": {},
                "bends": {},
                "strokes": {},
                "links": [],
                "stack": {
                  "back": [],
                  "front": []
                },
                "icons": {},
                "poses": {}
              }
            }
          ]
        }
      ]
    },
    {
      "id": "folder-gliwice",
      "name": "Gliwice",
      "mifas": [
        {
          "id": "mifa-ga-melfi",
          "document": {
            "project": {
              "name": "MIFA GA MELFI",
              "plant": "",
              "shop": "",
              "scenario": "Current",
              "rate": "",
              "shifts": "",
              "perDay": "",
              "diversity": "",
              "updated": ""
            },
            "flows": [
              {
                "id": "f-kwrq6b",
                "flowNumber": "1",
                "building": "",
                "packaging": "",
                "supplier": "",
                "direct": false,
                "dock": "",
                "transportTruck": "",
                "unloadingBuffer": false,
                "bufferNumber": "",
                "transportToWarehouse": "",
                "warehouse": "",
                "kitting": false,
                "kitNumber": "",
                "transportToKitting": "",
                "sequencing": false,
                "sequencingNumber": "",
                "transportToSequencing": "",
                "transportKitToLine": "",
                "transportSeqToLine": "",
                "productionLine": "",
                "emptiesFromLine": "",
                "emptiesFromSequencing": "",
                "emptiesFromKitting": "",
                "emptiesStore": "",
                "emptiesDock": "",
                "trigger": "",
                "system": ""
              }
            ],
            "positions": {},
            "glyphs": {},
            "marks": [
              {
                "id": "mark-vewtvm",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 2264,
                "y": -8,
                "width": 1352,
                "height": 2768,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-8c904x",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 56,
                "y": 336,
                "width": 248,
                "height": 320,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-9sqd4k",
                "name": "SUPPLIERS",
                "symbol": "rectangle",
                "x": 155,
                "y": 374,
                "width": 123,
                "height": 28,
                "shape": "text",
                "color": "#c5221f",
                "bold": true,
                "font": 23
              },
              {
                "id": "mark-0gp9ew",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 384,
                "y": 72,
                "width": 688,
                "height": 240,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-1nh6ba",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 1160,
                "y": 72,
                "width": 944,
                "height": 536,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-1znkls",
                "name": "NOLA",
                "symbol": "rectangle",
                "x": 411,
                "y": 110,
                "width": 64,
                "height": 28,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 23
              },
              {
                "id": "mark-uep4vg",
                "name": "",
                "symbol": "rectangle",
                "x": 403,
                "y": 264,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00ff00"
              },
              {
                "id": "mark-agt9z7",
                "name": "SMALL BOXES",
                "symbol": "rectangle",
                "x": 435,
                "y": 257,
                "width": 81,
                "height": 13,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 11
              },
              {
                "id": "mark-gaox33",
                "name": "Production line in batches",
                "symbol": "rectangle",
                "x": 3552,
                "y": 184,
                "width": 48,
                "height": 2560,
                "artwork": "process-production-line-in-batches"
              },
              {
                "id": "mark-hsvcar",
                "name": "RBV SB = 0,44",
                "symbol": "rectangle",
                "x": 435,
                "y": 273,
                "width": 81,
                "height": 13,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 11
              },
              {
                "id": "mark-weg6lh",
                "name": "Truck, small boxes full",
                "symbol": "rectangle",
                "x": 280,
                "y": 200,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-sb-full"
              },
              {
                "id": "mark-0i8g1q",
                "name": "Truck, small boxes full",
                "symbol": "rectangle",
                "x": 400,
                "y": 200,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-sb-full",
                "flip": true
              },
              {
                "id": "mark-1x2fhc",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 491,
                "y": 177,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-0y5v5n",
                "name": "man-handled transfert",
                "symbol": "rectangle",
                "x": 499,
                "y": 144,
                "width": 16,
                "height": 24,
                "artwork": "materials-man-transfer"
              },
              {
                "id": "mark-oxunpy",
                "name": "Visual Information Flow",
                "symbol": "rectangle",
                "x": 515,
                "y": 128,
                "width": 32,
                "height": 11,
                "artwork": "information-visual-information-flow"
              },
              {
                "id": "mark-li8djf",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 571,
                "y": 167,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-nymkn9",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 571,
                "y": 193,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-bi6gmf",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 576,
                "y": 171,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-71hlhj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 602,
                "y": 171,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-atttv8",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 603,
                "y": 200,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-t5h7up",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 587,
                "y": 137,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-hn1x5x",
                "name": "",
                "symbol": "rectangle",
                "x": 659,
                "y": 216,
                "width": 88,
                "height": 80,
                "shape": "rectangle"
              },
              {
                "id": "mark-tv6c21",
                "name": "",
                "symbol": "rectangle",
                "x": 659,
                "y": 120,
                "width": 88,
                "height": 80,
                "shape": "rectangle"
              },
              {
                "id": "mark-v8t3hn",
                "name": "REPACKING",
                "symbol": "rectangle",
                "x": 678,
                "y": 215,
                "width": 53,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-nbcx27",
                "name": "STOCK SB",
                "symbol": "rectangle",
                "x": 680,
                "y": 120,
                "width": 47,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-sp8n5t",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 670,
                "y": 144,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-jqouyk",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 694,
                "y": 144,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-yymezu",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 718,
                "y": 144,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-920k01",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 718,
                "y": 168,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-1a4hu6",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 670,
                "y": 168,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-hkc15z",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 694,
                "y": 168,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-t2bqs3",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 717,
                "y": 267,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ul5awm",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 672,
                "y": 267,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ws7pbk",
                "name": "man-handled transfert",
                "symbol": "rectangle",
                "x": 694,
                "y": 240,
                "width": 16,
                "height": 24,
                "artwork": "materials-man-transfer"
              },
              {
                "id": "mark-wn85a8",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 755,
                "y": 265,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-jhs7te",
                "name": "Controlled inventory: Small Boxes empty",
                "symbol": "rectangle",
                "x": 776,
                "y": 120,
                "width": 66,
                "height": 80,
                "artwork": "inventories-controlled-inventory-small-boxes-empty"
              },
              {
                "id": "mark-ta38dv",
                "name": "transfert by Truck",
                "symbol": "rectangle",
                "x": 968,
                "y": 128,
                "width": 80,
                "height": 28,
                "artwork": "materials-truck-transfer"
              },
              {
                "id": "mark-vbedl4",
                "name": "transfert by Truck",
                "symbol": "rectangle",
                "x": 968,
                "y": 176,
                "width": 80,
                "height": 28,
                "artwork": "materials-truck-transfer"
              },
              {
                "id": "mark-r01kyo",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 864,
                "y": 112,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-ib8vs4",
                "name": "Small Boxes delivered by Forklift empty",
                "symbol": "rectangle",
                "x": 868,
                "y": 161,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-empty"
              },
              {
                "id": "mark-vmoo9t",
                "name": "SIT WAREHOUSE (MAF + MEP)",
                "symbol": "rectangle",
                "x": 1192,
                "y": 112,
                "width": 330,
                "height": 28,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 23
              },
              {
                "id": "mark-hco5t6",
                "name": "Truck, small boxes full",
                "symbol": "rectangle",
                "x": 1200,
                "y": 240,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-sb-full",
                "flip": true
              },
              {
                "id": "mark-battxc",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1368,
                "y": 241,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-29dbth",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1400,
                "y": 246,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-hhzhkk",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1400,
                "y": 218,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-274ivz",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1373,
                "y": 218,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-zyyknu",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1368,
                "y": 215,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-zin6jv",
                "name": "Visual Information Flow",
                "symbol": "rectangle",
                "x": 1312,
                "y": 173,
                "width": 32,
                "height": 11,
                "artwork": "information-visual-information-flow"
              },
              {
                "id": "mark-7fkyux",
                "name": "man-handled transfert",
                "symbol": "rectangle",
                "x": 1296,
                "y": 189,
                "width": 16,
                "height": 24,
                "artwork": "materials-man-transfer"
              },
              {
                "id": "mark-y9v8ae",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1291,
                "y": 222,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-9b48pb",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1572,
                "y": 304,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-c01t6n",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1521,
                "y": 304,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-t9v3rm",
                "name": "",
                "symbol": "rectangle",
                "x": 1512,
                "y": 253,
                "width": 88,
                "height": 80,
                "shape": "rectangle"
              },
              {
                "id": "mark-9g40ox",
                "name": "man-handled transfert",
                "symbol": "rectangle",
                "x": 1548,
                "y": 277,
                "width": 16,
                "height": 24,
                "artwork": "materials-man-transfer"
              },
              {
                "id": "mark-xo91ta",
                "name": "REPACKING",
                "symbol": "rectangle",
                "x": 1530,
                "y": 253,
                "width": 53,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-644g28",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1437,
                "y": 259,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-fhlrpd",
                "name": "",
                "symbol": "rectangle",
                "x": 1648,
                "y": 165,
                "width": 88,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-262b6f",
                "name": "STOCK SB",
                "symbol": "rectangle",
                "x": 1672,
                "y": 165,
                "width": 47,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-bpz0df",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1659,
                "y": 189,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-jsx821",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1683,
                "y": 189,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-jrhsiz",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1707,
                "y": 189,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-cg5a7a",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1707,
                "y": 213,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-c04zyz",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1659,
                "y": 213,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-mxbpep",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1683,
                "y": 213,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-vbsr1e",
                "name": "NOT HO",
                "symbol": "rectangle",
                "x": 1443,
                "y": 294,
                "width": 37,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-vs3mc2",
                "name": "HO",
                "symbol": "rectangle",
                "x": 1528,
                "y": 205,
                "width": 14,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-5kzw6f",
                "name": "HO",
                "symbol": "rectangle",
                "x": 1639,
                "y": 296,
                "width": 14,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-va31k5",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1659,
                "y": 237,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-3ksya7",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1683,
                "y": 237,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-trkntz",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1707,
                "y": 237,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-qvrru9",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1707,
                "y": 261,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-i5d3f3",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1659,
                "y": 261,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-mh8chd",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1683,
                "y": 261,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-uuw019",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1832,
                "y": 221,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-koc1qu",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1832,
                "y": 253,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-quvwpi",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1864,
                "y": 258,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-0u31n2",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1864,
                "y": 226,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-foelqa",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1837,
                "y": 226,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-1w7qqa",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1752,
                "y": 237,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-luwfps",
                "name": "Truck, small boxes full",
                "symbol": "rectangle",
                "x": 2000,
                "y": 256,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-sb-full"
              },
              {
                "id": "mark-5con48",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1911,
                "y": 237,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-ncxt0i",
                "name": "",
                "symbol": "rectangle",
                "x": 1200,
                "y": 328,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00ff00"
              },
              {
                "id": "mark-nfw1f4",
                "name": "SMALL BOXES",
                "symbol": "rectangle",
                "x": 1232,
                "y": 320,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-zjwpau",
                "name": "RBV SB = 0,44",
                "symbol": "rectangle",
                "x": 1232,
                "y": 336,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-lu0ssv",
                "name": "",
                "symbol": "rectangle",
                "x": 1200,
                "y": 536,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00b0f0"
              },
              {
                "id": "mark-hi9yqk",
                "name": "LARGE VOLUME",
                "symbol": "rectangle",
                "x": 1232,
                "y": 528,
                "width": 86,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-mtu61w",
                "name": "REV VL = 0,2",
                "symbol": "rectangle",
                "x": 1232,
                "y": 544,
                "width": 68,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-00bs3n",
                "name": "Truck, large volume full",
                "symbol": "rectangle",
                "x": 1208,
                "y": 464,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-lv-full",
                "flip": true
              },
              {
                "id": "mark-hnx918",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1368,
                "y": 464,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-s87qy7",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1368,
                "y": 440,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-empty"
              },
              {
                "id": "mark-8lrywf",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1296.5,
                "y": 440,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-xnrhw7",
                "name": "",
                "symbol": "rectangle",
                "x": 1560,
                "y": 400,
                "width": 88,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-pj2c0o",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1575,
                "y": 432,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-c0xfzu",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1575,
                "y": 448,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-a88jmd",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1575,
                "y": 424,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-hivc99",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1575,
                "y": 472,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-t9bnee",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1575,
                "y": 496,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-aj4a4i",
                "name": "STOCK LV",
                "symbol": "rectangle",
                "x": 1583,
                "y": 401,
                "width": 45,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-dghwzm",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1456,
                "y": 440,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-je9s3p",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1680,
                "y": 440,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-64pxf5",
                "name": "Truck, large volume full",
                "symbol": "rectangle",
                "x": 1984,
                "y": 464,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-lv-full"
              },
              {
                "id": "mark-5xm2un",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1784,
                "y": 464,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full",
                "flip": true
              },
              {
                "id": "mark-39qmy9",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1880,
                "y": 440,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-goewf4",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 1160,
                "y": 672,
                "width": 944,
                "height": 1648,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-g01cyn",
                "name": "SUPPLIER PARK",
                "symbol": "rectangle",
                "x": 1200,
                "y": 743,
                "width": 335,
                "height": 56,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 45
              },
              {
                "id": "mark-kwspaw",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 1200,
                "y": 848,
                "width": 864,
                "height": 264,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-s9t3ko",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 1208,
                "y": 1168,
                "width": 864,
                "height": 456,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-7l5i59",
                "name": "SIT ",
                "symbol": "rectangle",
                "x": 1240,
                "y": 888,
                "width": 41,
                "height": 28,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 23
              },
              {
                "id": "mark-7m6z0r",
                "name": "Truck, small boxes full",
                "symbol": "rectangle",
                "x": 1232,
                "y": 984,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-sb-full",
                "flip": true
              },
              {
                "id": "mark-0mgztp",
                "name": "",
                "symbol": "rectangle",
                "x": 1232,
                "y": 1048,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00ff00"
              },
              {
                "id": "mark-7oz9uh",
                "name": "SMALL BOXES",
                "symbol": "rectangle",
                "x": 1264,
                "y": 1040,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-bnuvxq",
                "name": "RBV SB = 8,58",
                "symbol": "rectangle",
                "x": 1264,
                "y": 1056,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-zb0jhw",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1352,
                "y": 960,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-6f2ffr",
                "name": "Truck, small boxes full",
                "symbol": "rectangle",
                "x": 2128,
                "y": 296,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-sb-full"
              },
              {
                "id": "mark-1t866c",
                "name": "SIT / MULTILOG / BCUBE MAKE (JIS3)\n",
                "symbol": "rectangle",
                "x": 1240,
                "y": 1210,
                "width": 402,
                "height": 56,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 23
              },
              {
                "id": "mark-x0p8d7",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1415,
                "y": 1328,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-pllg2o",
                "name": "Truck, small boxes full",
                "symbol": "rectangle",
                "x": 1240,
                "y": 1352,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-sb-full",
                "flip": true
              },
              {
                "id": "mark-u5czdc",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1415,
                "y": 1352,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-vybfol",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1447,
                "y": 1355,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-gm32di",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1447,
                "y": 1331,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-sptft2",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1420,
                "y": 1331,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-5dztxa",
                "name": "Visual Information Flow",
                "symbol": "rectangle",
                "x": 1352,
                "y": 1280,
                "width": 32,
                "height": 11,
                "artwork": "information-visual-information-flow"
              },
              {
                "id": "mark-m2vpys",
                "name": "man-handled transfert",
                "symbol": "rectangle",
                "x": 1336,
                "y": 1296,
                "width": 16,
                "height": 24,
                "artwork": "materials-man-transfer"
              },
              {
                "id": "mark-6kzuy4",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1328,
                "y": 1331,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-h99muc",
                "name": "",
                "symbol": "rectangle",
                "x": 1598,
                "y": 1275,
                "width": 88,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-931icc",
                "name": "STOCK SB",
                "symbol": "rectangle",
                "x": 1618,
                "y": 1280,
                "width": 47,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-6hl71y",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1608,
                "y": 1304,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-g4gx3y",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1632,
                "y": 1304,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-2xkfhf",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1656,
                "y": 1304,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-aqwe6e",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1656,
                "y": 1328,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-c1r7xy",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1608,
                "y": 1328,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-a0xxz3",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1632,
                "y": 1328,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-f9dmjd",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1608,
                "y": 1352,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ino7dy",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1632,
                "y": 1352,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-mtgks3",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1656,
                "y": 1352,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-6qthg2",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1656,
                "y": 1376,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ny12zp",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1608,
                "y": 1376,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-16qdfy",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1632,
                "y": 1376,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-tc3lam",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1496,
                "y": 1328,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-a74m99",
                "name": "Pallet control \nhomogeneous\n",
                "symbol": "rectangle",
                "x": 1399,
                "y": 1272,
                "width": 56,
                "height": 16,
                "shape": "text",
                "align": "left",
                "leading": 0.6,
                "runs": [
                  {
                    "text": "Pallet control \nhomogeneous",
                    "font": 8
                  },
                  {
                    "text": "\n",
                    "font": 9
                  }
                ]
              },
              {
                "id": "mark-77wxj5",
                "name": "",
                "symbol": "rectangle",
                "x": 1232,
                "y": 1408,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00ff00"
              },
              {
                "id": "mark-6bn8yn",
                "name": "SMALL BOXES",
                "symbol": "rectangle",
                "x": 1264,
                "y": 1400,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-517whr",
                "name": "RBV SB = 2,05",
                "symbol": "rectangle",
                "x": 1264,
                "y": 1416,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-5870wu",
                "name": "",
                "symbol": "rectangle",
                "x": 1600,
                "y": 1456,
                "width": 88,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-18j55z",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1616,
                "y": 1488,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-ugtex7",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1616,
                "y": 1504,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-e33rq4",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1616,
                "y": 1480,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-10htsx",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1616,
                "y": 1528,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-9jy4gz",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1616,
                "y": 1552,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-geyl2b",
                "name": "STOCK LV",
                "symbol": "rectangle",
                "x": 1624,
                "y": 1457,
                "width": 45,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-vg1ww4",
                "name": "Truck, large volume full",
                "symbol": "rectangle",
                "x": 1240,
                "y": 1496,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-lv-full",
                "flip": true
              },
              {
                "id": "mark-en9snt",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 1408,
                "y": 1496,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-lgvodr",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1408,
                "y": 1472,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-empty"
              },
              {
                "id": "mark-ukglw5",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1333.5,
                "y": 1472,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-yfkesp",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1496,
                "y": 1472,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-l6323o",
                "name": "",
                "symbol": "rectangle",
                "x": 1232,
                "y": 1552,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00b0f0"
              },
              {
                "id": "mark-cx5lbr",
                "name": "LARGE VOLUME",
                "symbol": "rectangle",
                "x": 1264,
                "y": 1544,
                "width": 86,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-jdxnis",
                "name": "REV VL = 3,1",
                "symbol": "rectangle",
                "x": 1264,
                "y": 1560,
                "width": 67,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-z7kc9w",
                "name": "",
                "symbol": "rectangle",
                "x": 1832,
                "y": 1312,
                "width": 144,
                "height": 232,
                "shape": "rectangle"
              },
              {
                "id": "mark-5qz9aw",
                "name": "SEQUENCING",
                "symbol": "rectangle",
                "x": 1872,
                "y": 1320,
                "width": 61,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-sm1izl",
                "name": "",
                "symbol": "rectangle",
                "x": 1890,
                "y": 1443,
                "width": 2,
                "height": 80,
                "shape": "line",
                "fill": "none"
              },
              {
                "id": "mark-h19ptj",
                "name": "Operator",
                "symbol": "rectangle",
                "x": 1903,
                "y": 1465,
                "width": 22,
                "height": 32,
                "artwork": "process-operator"
              },
              {
                "id": "mark-f0rt90",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1850,
                "y": 1483,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-5jezmi",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 1850,
                "y": 1459,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-r354e6",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 1200,
                "y": 1680,
                "width": 864,
                "height": 264,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-f82m5m",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 1200,
                "y": 2008,
                "width": 864,
                "height": 264,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-uxmp7n",
                "name": "PLASTIC SHOP\n",
                "symbol": "rectangle",
                "x": 1240,
                "y": 1736,
                "width": 164,
                "height": 56,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 23
              },
              {
                "id": "mark-u0lnts",
                "name": "SUPPLIERS or (SIT/MULTILOG/BCUBE) BUY\n",
                "symbol": "rectangle",
                "x": 1240,
                "y": 2064,
                "width": 465,
                "height": 56,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 23
              },
              {
                "id": "mark-qloh32",
                "name": "",
                "symbol": "rectangle",
                "x": 2457,
                "y": 400,
                "width": 88,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-7mny23",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2472,
                "y": 432,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-t6fh6u",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2472,
                "y": 448,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-hoinfd",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2472,
                "y": 424,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-xulks2",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2472,
                "y": 472,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-hv78r1",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2472,
                "y": 496,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-yfh9qi",
                "name": "STOCK LV",
                "symbol": "rectangle",
                "x": 2480,
                "y": 401,
                "width": 45,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-pjmriv",
                "name": "",
                "symbol": "rectangle",
                "x": 2296,
                "y": 424,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00b0f0"
              },
              {
                "id": "mark-k7vc10",
                "name": "LARGE VOLUME",
                "symbol": "rectangle",
                "x": 2328,
                "y": 416,
                "width": 86,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-d09555",
                "name": "REV VL = 0,2",
                "symbol": "rectangle",
                "x": 2328,
                "y": 432,
                "width": 68,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-k5qxjh",
                "name": "",
                "symbol": "rectangle",
                "x": 2456,
                "y": 936,
                "width": 136,
                "height": 104,
                "shape": "rectangle"
              },
              {
                "id": "mark-r0gxei",
                "name": "Tugger train, small boxes full",
                "symbol": "rectangle",
                "x": 1472,
                "y": 976,
                "width": 177,
                "height": 28,
                "artwork": "material-tugger-train-sb-full"
              },
              {
                "id": "mark-prt9ru",
                "name": "PARKING STATION",
                "symbol": "rectangle",
                "x": 2480,
                "y": 936,
                "width": 82,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-gbpavo",
                "name": "Flat cart, small boxes full",
                "symbol": "rectangle",
                "x": 2472,
                "y": 962,
                "width": 48,
                "height": 29,
                "artwork": "material-flat-cart-sb-full"
              },
              {
                "id": "mark-5s8q3q",
                "name": "Flat cart, small boxes full",
                "symbol": "rectangle",
                "x": 2528,
                "y": 962,
                "width": 48,
                "height": 29,
                "artwork": "material-flat-cart-sb-full"
              },
              {
                "id": "mark-n2fac9",
                "name": "Flat cart, small boxes full",
                "symbol": "rectangle",
                "x": 2472,
                "y": 999,
                "width": 48,
                "height": 29,
                "artwork": "material-flat-cart-sb-full"
              },
              {
                "id": "mark-arjd3u",
                "name": "Flat cart, small boxes full",
                "symbol": "rectangle",
                "x": 2528,
                "y": 999,
                "width": 48,
                "height": 29,
                "artwork": "material-flat-cart-sb-full"
              },
              {
                "id": "mark-7s3ncn",
                "name": "",
                "symbol": "rectangle",
                "x": 2320,
                "y": 1016,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00ff00"
              },
              {
                "id": "mark-shzh77",
                "name": "SMALL BOXES",
                "symbol": "rectangle",
                "x": 2352,
                "y": 1008,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-7xbv0n",
                "name": "RBV SB = 8,58",
                "symbol": "rectangle",
                "x": 2352,
                "y": 1024,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-q843ti",
                "name": "Roll",
                "symbol": "rectangle",
                "x": 1912,
                "y": 1384,
                "width": 28,
                "height": 32,
                "artwork": "material-roll"
              },
              {
                "id": "mark-tls6a2",
                "name": "Screen",
                "symbol": "rectangle",
                "x": 1864,
                "y": 1387,
                "width": 32,
                "height": 28,
                "artwork": "information-screen"
              },
              {
                "id": "mark-jdb4oi",
                "name": "FAKIR",
                "symbol": "rectangle",
                "x": 1891,
                "y": 1345,
                "width": 24,
                "height": 10,
                "shape": "text",
                "color": "#00b0f0",
                "font": 8
              },
              {
                "id": "mark-e9yfe6",
                "name": "",
                "symbol": "rectangle",
                "x": 1903,
                "y": 1365,
                "width": 2,
                "height": 16,
                "shape": "line",
                "fill": "none",
                "border": "#00b0f0",
                "arrow": "end"
              },
              {
                "id": "mark-hgtypn",
                "name": "",
                "symbol": "rectangle",
                "x": 3008,
                "y": 752,
                "width": 144,
                "height": 232,
                "shape": "rectangle"
              },
              {
                "id": "mark-8sqw13",
                "name": "SEQUENCING",
                "symbol": "rectangle",
                "x": 3048,
                "y": 760,
                "width": 61,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-kvvptm",
                "name": "",
                "symbol": "rectangle",
                "x": 3066,
                "y": 883,
                "width": 2,
                "height": 80,
                "shape": "line",
                "fill": "none"
              },
              {
                "id": "mark-02n266",
                "name": "Operator",
                "symbol": "rectangle",
                "x": 3079,
                "y": 905,
                "width": 22,
                "height": 32,
                "artwork": "process-operator"
              },
              {
                "id": "mark-jj0ulf",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 3026,
                "y": 923,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-uacmgr",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 3026,
                "y": 899,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-xcm0pw",
                "name": "Roll",
                "symbol": "rectangle",
                "x": 3088,
                "y": 824,
                "width": 28,
                "height": 32,
                "artwork": "material-roll"
              },
              {
                "id": "mark-selco7",
                "name": "Screen",
                "symbol": "rectangle",
                "x": 3040,
                "y": 827,
                "width": 32,
                "height": 28,
                "artwork": "information-screen"
              },
              {
                "id": "mark-mb1dlo",
                "name": "FAKIR",
                "symbol": "rectangle",
                "x": 3067,
                "y": 785,
                "width": 24,
                "height": 10,
                "shape": "text",
                "color": "#00b0f0",
                "font": 8
              },
              {
                "id": "mark-8b2m6d",
                "name": "",
                "symbol": "rectangle",
                "x": 3079,
                "y": 805,
                "width": 2,
                "height": 16,
                "shape": "line",
                "fill": "none",
                "border": "#00b0f0",
                "arrow": "end"
              },
              {
                "id": "mark-j57zf1",
                "name": "Tugger train, frame",
                "symbol": "rectangle",
                "x": 3168,
                "y": 824,
                "width": 132,
                "height": 29,
                "artwork": "material-tugger-train-frame"
              },
              {
                "id": "mark-q7w3ca",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3108,
                "y": 906,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-mxs1gz",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 1932,
                "y": 1465,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-f8s00a",
                "name": "",
                "symbol": "rectangle",
                "x": 3008,
                "y": 440,
                "width": 144,
                "height": 232,
                "shape": "rectangle"
              },
              {
                "id": "mark-bzuxek",
                "name": "KITTING",
                "symbol": "rectangle",
                "x": 3062,
                "y": 448,
                "width": 37,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-mnzkql",
                "name": "",
                "symbol": "rectangle",
                "x": 3066,
                "y": 571,
                "width": 2,
                "height": 80,
                "shape": "line",
                "fill": "none"
              },
              {
                "id": "mark-38msgn",
                "name": "Operator",
                "symbol": "rectangle",
                "x": 3079,
                "y": 593,
                "width": 22,
                "height": 32,
                "artwork": "process-operator"
              },
              {
                "id": "mark-dsjnoc",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 3026,
                "y": 611,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-5te8zn",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 3026,
                "y": 587,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-3fliwj",
                "name": "Roll",
                "symbol": "rectangle",
                "x": 3088,
                "y": 512,
                "width": 28,
                "height": 32,
                "artwork": "material-roll"
              },
              {
                "id": "mark-djj6ib",
                "name": "Screen",
                "symbol": "rectangle",
                "x": 3040,
                "y": 515,
                "width": 32,
                "height": 28,
                "artwork": "information-screen"
              },
              {
                "id": "mark-ugra7s",
                "name": "FAKIR",
                "symbol": "rectangle",
                "x": 3067,
                "y": 473,
                "width": 24,
                "height": 10,
                "shape": "text",
                "color": "#00b0f0",
                "font": 8
              },
              {
                "id": "mark-tci86w",
                "name": "",
                "symbol": "rectangle",
                "x": 3079,
                "y": 493,
                "width": 2,
                "height": 16,
                "shape": "line",
                "fill": "none",
                "border": "#00b0f0",
                "arrow": "end"
              },
              {
                "id": "mark-b73otg",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3108,
                "y": 906,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-qsr6ix",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3112,
                "y": 595,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-sph6yt",
                "name": "Tugger train, frame",
                "symbol": "rectangle",
                "x": 3168,
                "y": 580,
                "width": 132,
                "height": 29,
                "artwork": "material-tugger-train-frame"
              },
              {
                "id": "mark-c7u1aa",
                "name": "",
                "symbol": "rectangle",
                "x": 3176,
                "y": 440,
                "width": 352,
                "height": 96,
                "shape": "rectangle",
                "radius": 48
              },
              {
                "id": "mark-lb8npt",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3200,
                "y": 520,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-gj18ry",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3200,
                "y": 424,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-j2fu0i",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3336,
                "y": 520,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-2oh9nd",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3336,
                "y": 424,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-vb7y3q",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3472,
                "y": 520,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-622d92",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3472,
                "y": 424,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-el0tty",
                "name": "Tugger cart, small boxes full",
                "symbol": "rectangle",
                "x": 2616,
                "y": 912,
                "width": 80,
                "height": 30,
                "artwork": "material-tugger-cart-sb-full"
              },
              {
                "id": "mark-zhjrpx",
                "name": "Tugger cart, small boxes full",
                "symbol": "rectangle",
                "x": 2616,
                "y": 976,
                "width": 80,
                "height": 30,
                "artwork": "material-tugger-cart-sb-full"
              },
              {
                "id": "mark-ifxwb6",
                "name": "Tugger cart, small boxes full",
                "symbol": "rectangle",
                "x": 2552,
                "y": 608,
                "width": 80,
                "height": 30,
                "artwork": "material-tugger-cart-sb-full"
              },
              {
                "id": "mark-em5l5j",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 2559,
                "y": 460,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-9cgn3z",
                "name": "Tugger train, frame",
                "symbol": "rectangle",
                "x": 2122,
                "y": 1351,
                "width": 132,
                "height": 29,
                "artwork": "material-tugger-train-frame"
              },
              {
                "id": "mark-h75hj4",
                "name": "Tugger train, frame",
                "symbol": "rectangle",
                "x": 2120,
                "y": 1736,
                "width": 132,
                "height": 29,
                "artwork": "material-tugger-train-frame"
              },
              {
                "id": "mark-olit0y",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 2968,
                "y": 1776,
                "width": 288,
                "height": 280,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-bixu4p",
                "name": "PAINT SHOP\n",
                "symbol": "rectangle",
                "x": 2987,
                "y": 1813,
                "width": 136,
                "height": 56,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 23
              },
              {
                "id": "mark-xuvwnd",
                "name": "",
                "symbol": "rectangle",
                "x": 3104,
                "y": 1856,
                "width": 144,
                "height": 192,
                "shape": "rectangle"
              },
              {
                "id": "mark-24iryo",
                "name": "SEQUENCING",
                "symbol": "rectangle",
                "x": 3138,
                "y": 1862,
                "width": 73,
                "height": 13,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-yjg5r6",
                "name": "",
                "symbol": "rectangle",
                "x": 3163,
                "y": 1954,
                "width": 2,
                "height": 80,
                "shape": "line",
                "fill": "none"
              },
              {
                "id": "mark-ea3exi",
                "name": "Operator",
                "symbol": "rectangle",
                "x": 3176,
                "y": 1976,
                "width": 22,
                "height": 32,
                "artwork": "process-operator"
              },
              {
                "id": "mark-3k660q",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 3123,
                "y": 1994,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ebhst2",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 3123,
                "y": 1970,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-wayex7",
                "name": "Roll",
                "symbol": "rectangle",
                "x": 3184,
                "y": 1909,
                "width": 28,
                "height": 32,
                "artwork": "material-roll"
              },
              {
                "id": "mark-yyhgxw",
                "name": "Screen",
                "symbol": "rectangle",
                "x": 3136,
                "y": 1912,
                "width": 32,
                "height": 28,
                "artwork": "information-screen"
              },
              {
                "id": "mark-1gzwrn",
                "name": "FAKIR",
                "symbol": "rectangle",
                "x": 3163,
                "y": 1878,
                "width": 24,
                "height": 10,
                "shape": "text",
                "color": "#00b0f0",
                "font": 8
              },
              {
                "id": "mark-zei4jr",
                "name": "",
                "symbol": "rectangle",
                "x": 3175,
                "y": 1900,
                "width": 2,
                "height": 8,
                "shape": "line",
                "fill": "none",
                "border": "#00b0f0",
                "arrow": "end"
              },
              {
                "id": "mark-qw49b8",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3205,
                "y": 1977,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-7kxllf",
                "name": "Bumpers to be painted",
                "symbol": "rectangle",
                "x": 2451,
                "y": 1910,
                "width": 120,
                "height": 13,
                "shape": "text",
                "color": "#00b0f0",
                "font": 11
              },
              {
                "id": "mark-qnbiap",
                "name": "Dashboard and Fuel tank",
                "symbol": "rectangle",
                "x": 2564,
                "y": 1723,
                "width": 131,
                "height": 13,
                "shape": "text",
                "color": "#00b0f0",
                "font": 11
              },
              {
                "id": "mark-03bblp",
                "name": "",
                "symbol": "rectangle",
                "x": 2982,
                "y": 1905,
                "width": 112,
                "height": 72,
                "shape": "rectangle"
              },
              {
                "id": "mark-zpaxct",
                "name": "Painting",
                "symbol": "rectangle",
                "x": 3011,
                "y": 1931,
                "width": 53,
                "height": 17,
                "shape": "text"
              },
              {
                "id": "mark-ts3aqn",
                "name": "Tugger cart, small boxes full",
                "symbol": "rectangle",
                "x": 2168,
                "y": 1856,
                "width": 80,
                "height": 30,
                "artwork": "material-tugger-cart-sb-full"
              },
              {
                "id": "mark-ifwmis",
                "name": "Bumpers not to be painted",
                "symbol": "rectangle",
                "x": 2380,
                "y": 1990,
                "width": 140,
                "height": 13,
                "shape": "text",
                "color": "#00b0f0",
                "font": 11
              },
              {
                "id": "mark-qt0zdg",
                "name": "JIT / KANBAN",
                "symbol": "rectangle",
                "x": 2169,
                "y": 1828,
                "width": 72,
                "height": 13,
                "shape": "text",
                "color": "#00b0f0",
                "font": 11
              },
              {
                "id": "mark-wm8mj2",
                "name": "JIS 1 (if produced in JIS)\nJIS 2 (if sequenced)\n",
                "symbol": "rectangle",
                "x": 2123,
                "y": 1693,
                "width": 128,
                "height": 30,
                "shape": "text",
                "color": "#00b0f0",
                "align": "left",
                "font": 11,
                "leading": 0.95
              },
              {
                "id": "mark-ckz7on",
                "name": "Tugger train, frame",
                "symbol": "rectangle",
                "x": 2120,
                "y": 2064,
                "width": 132,
                "height": 29,
                "artwork": "material-tugger-train-frame"
              },
              {
                "id": "mark-feq8vb",
                "name": "Tugger cart, small boxes full",
                "symbol": "rectangle",
                "x": 2168,
                "y": 2136,
                "width": 80,
                "height": 30,
                "artwork": "material-tugger-cart-sb-full"
              },
              {
                "id": "mark-zckb0g",
                "name": "Tugger cart, small boxes full",
                "symbol": "rectangle",
                "x": 2168,
                "y": 2208,
                "width": 80,
                "height": 30,
                "artwork": "material-tugger-cart-sb-full"
              },
              {
                "id": "mark-k242r0",
                "name": "",
                "symbol": "rectangle",
                "x": 2713,
                "y": 2168,
                "width": 88,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-8yufly",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2730,
                "y": 2219,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-mb44jc",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2730,
                "y": 2235,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-n24qw4",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2730,
                "y": 2211,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-0c2mnx",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2730,
                "y": 2259,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-z5nxfu",
                "name": "STOCK\n1 day\n",
                "symbol": "rectangle",
                "x": 2744,
                "y": 2176,
                "width": 32,
                "height": 18,
                "shape": "text",
                "font": 9,
                "leading": 0.65
              },
              {
                "id": "mark-i336ti",
                "name": "",
                "symbol": "rectangle",
                "x": 3016,
                "y": 2168,
                "width": 144,
                "height": 192,
                "shape": "rectangle"
              },
              {
                "id": "mark-8ulh1y",
                "name": "FLASHING AND\nSEQUENCING",
                "symbol": "rectangle",
                "x": 3046,
                "y": 2174,
                "width": 82,
                "height": 14,
                "shape": "text",
                "font": 11,
                "leading": 0.65
              },
              {
                "id": "mark-80cwf6",
                "name": "",
                "symbol": "rectangle",
                "x": 3075,
                "y": 2266,
                "width": 2,
                "height": 80,
                "shape": "line",
                "fill": "none"
              },
              {
                "id": "mark-qe54sp",
                "name": "Operator",
                "symbol": "rectangle",
                "x": 3088,
                "y": 2288,
                "width": 22,
                "height": 32,
                "artwork": "process-operator"
              },
              {
                "id": "mark-wvij69",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 3035,
                "y": 2306,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-dq9xwk",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 3035,
                "y": 2282,
                "width": 24,
                "height": 18,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-hmywrc",
                "name": "Roll",
                "symbol": "rectangle",
                "x": 3096,
                "y": 2221,
                "width": 28,
                "height": 32,
                "artwork": "material-roll"
              },
              {
                "id": "mark-32utb2",
                "name": "Screen",
                "symbol": "rectangle",
                "x": 3048,
                "y": 2224,
                "width": 32,
                "height": 28,
                "artwork": "information-screen"
              },
              {
                "id": "mark-my5d84",
                "name": "FAKIR",
                "symbol": "rectangle",
                "x": 3075,
                "y": 2194,
                "width": 24,
                "height": 10,
                "shape": "text",
                "color": "#00b0f0",
                "font": 8
              },
              {
                "id": "mark-gpnn5x",
                "name": "",
                "symbol": "rectangle",
                "x": 3087,
                "y": 2212,
                "width": 2,
                "height": 8,
                "shape": "line",
                "fill": "none",
                "border": "#00b0f0",
                "arrow": "end"
              },
              {
                "id": "mark-xqlcbi",
                "name": "Frame cart",
                "symbol": "rectangle",
                "x": 3117,
                "y": 2289,
                "width": 32,
                "height": 32,
                "artwork": "material-frame-cart"
              },
              {
                "id": "mark-lbh4qa",
                "name": "Tugger train, frame",
                "symbol": "rectangle",
                "x": 2842,
                "y": 2183,
                "width": 132,
                "height": 29,
                "artwork": "material-tugger-train-frame"
              },
              {
                "id": "mark-8hrhl3",
                "name": "BATTERY PHEV",
                "symbol": "rectangle",
                "x": 2867,
                "y": 2232,
                "width": 82,
                "height": 13,
                "shape": "text",
                "color": "#00b0f0",
                "font": 11
              },
              {
                "id": "mark-3pvxlz",
                "name": "Tugger train, frame",
                "symbol": "rectangle",
                "x": 3184,
                "y": 2184,
                "width": 132,
                "height": 29,
                "artwork": "material-tugger-train-frame"
              },
              {
                "id": "mark-dzdx41",
                "name": "BATTERY PHEV",
                "symbol": "rectangle",
                "x": 3209,
                "y": 2233,
                "width": 82,
                "height": 13,
                "shape": "text",
                "color": "#00b0f0",
                "font": 11
              },
              {
                "id": "mark-zfddwl",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 544,
                "y": 456,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full"
              },
              {
                "id": "mark-gj5h9v",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 664,
                "y": 544,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full"
              },
              {
                "id": "mark-ce0gh4",
                "name": "",
                "symbol": "rectangle",
                "x": 2297,
                "y": 2712,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00b0f0"
              },
              {
                "id": "mark-htwww4",
                "name": "LARGE VOLUME",
                "symbol": "rectangle",
                "x": 2329,
                "y": 2704,
                "width": 86,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-isccca",
                "name": "REV VL = 3,17",
                "symbol": "rectangle",
                "x": 2329,
                "y": 2720,
                "width": 73,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-yw239s",
                "name": "Truck, large volume full",
                "symbol": "rectangle",
                "x": 2288,
                "y": 2648,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-lv-full",
                "flip": true
              },
              {
                "id": "mark-w54w7l",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2465,
                "y": 2648,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-5frk3w",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 2465,
                "y": 2624,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-empty"
              },
              {
                "id": "mark-altee8",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 2390.5,
                "y": 2624,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-y4n076",
                "name": "",
                "symbol": "rectangle",
                "x": 2657,
                "y": 2584,
                "width": 88,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-i5y89a",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2672,
                "y": 2616,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-94dial",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2672,
                "y": 2632,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-gaq41k",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2672,
                "y": 2608,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-ofdleg",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2672,
                "y": 2656,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-b25u20",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 2672,
                "y": 2680,
                "width": 56,
                "height": 24,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-aibz0h",
                "name": "STOCK LV",
                "symbol": "rectangle",
                "x": 2680,
                "y": 2585,
                "width": 45,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-8njela",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 2553,
                "y": 2624,
                "width": 53,
                "height": 24,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-92e9pa",
                "name": "",
                "symbol": "rectangle",
                "x": 2659,
                "y": 2384,
                "width": 88,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-yvykpf",
                "name": "STOCK SB",
                "symbol": "rectangle",
                "x": 2683,
                "y": 2384,
                "width": 47,
                "height": 11,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-pticyg",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2670,
                "y": 2408,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ia3ohl",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2694,
                "y": 2408,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-4jwkuf",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2718,
                "y": 2408,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-03dbt6",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2718,
                "y": 2432,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-kg0rd8",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2670,
                "y": 2432,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-0i0dys",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2694,
                "y": 2432,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-wr5xtu",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2670,
                "y": 2456,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-loh77d",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2694,
                "y": 2456,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-us0v3l",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2718,
                "y": 2456,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-5v4z0q",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2718,
                "y": 2480,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-o5nrrw",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2670,
                "y": 2480,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-hvqlmq",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2694,
                "y": 2480,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-sekgwf",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 2464,
                "y": 2401,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-n8fb3m",
                "name": "Truck, small boxes full",
                "symbol": "rectangle",
                "x": 2288,
                "y": 2424,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-sb-full",
                "flip": true
              },
              {
                "id": "mark-pi6n8r",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 2464,
                "y": 2427,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-d6y60l",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2496,
                "y": 2432,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-73a31s",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2496,
                "y": 2404,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-maiqpj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 2469,
                "y": 2404,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-xcjpi5",
                "name": "Visual Information Flow",
                "symbol": "rectangle",
                "x": 2408,
                "y": 2359,
                "width": 32,
                "height": 11,
                "artwork": "information-visual-information-flow"
              },
              {
                "id": "mark-3mezbo",
                "name": "man-handled transfert",
                "symbol": "rectangle",
                "x": 2392,
                "y": 2375,
                "width": 16,
                "height": 24,
                "artwork": "materials-man-transfer"
              },
              {
                "id": "mark-sdlt1z",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 2385,
                "y": 2408,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-638c4c",
                "name": "",
                "symbol": "rectangle",
                "x": 2296,
                "y": 2490,
                "width": 24,
                "height": 24,
                "shape": "ellipse",
                "fill": "#00ff00"
              },
              {
                "id": "mark-8uow4d",
                "name": "SMALL BOXES",
                "symbol": "rectangle",
                "x": 2328,
                "y": 2482,
                "width": 77,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-8rryfr",
                "name": "RBV SB = 0,9",
                "symbol": "rectangle",
                "x": 2328,
                "y": 2498,
                "width": 70,
                "height": 13,
                "shape": "text",
                "align": "left",
                "font": 11
              },
              {
                "id": "mark-kmicb7",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 2560,
                "y": 2408,
                "width": 58,
                "height": 23,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-6dnjmz",
                "name": "",
                "symbol": "rectangle",
                "x": 2824,
                "y": 2504,
                "width": 144,
                "height": 96,
                "shape": "rectangle"
              },
              {
                "id": "mark-lkvl0y",
                "name": "DISPATCH\n",
                "symbol": "rectangle",
                "x": 2872,
                "y": 2512,
                "width": 46,
                "height": 22,
                "shape": "text",
                "font": 9
              },
              {
                "id": "mark-4z30k7",
                "name": "Cart train, large volume full",
                "symbol": "rectangle",
                "x": 2832,
                "y": 2571,
                "width": 128,
                "height": 22,
                "artwork": "material-cart-train-lv-full"
              },
              {
                "id": "mark-ojlvjt",
                "name": "Cart train, empty",
                "symbol": "rectangle",
                "x": 2832,
                "y": 2550,
                "width": 128,
                "height": 6,
                "artwork": "material-cart-train-empty"
              },
              {
                "id": "mark-lkw7ob",
                "name": "MELFI",
                "symbol": "rectangle",
                "x": 2304,
                "y": 63,
                "width": 128,
                "height": 56,
                "shape": "text",
                "color": "#c5221f",
                "align": "left",
                "bold": true,
                "font": 45
              },
              {
                "id": "mark-olhoui",
                "name": "",
                "symbol": "rectangle",
                "x": 3552,
                "y": 24,
                "width": 48,
                "height": 136,
                "shape": "rectangle"
              },
              {
                "id": "mark-7mjpne",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 464,
                "y": 576,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full"
              }
            ],
            "sizes": {},
            "bends": {
              "link-plwj8e": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 471.51194981385515
                },
                "to": {
                  "side": "w",
                  "at": 240
                },
                "corners": [
                  {
                    "x": 336,
                    "y": 471.51194981385515
                  },
                  {
                    "x": 336,
                    "y": 240
                  },
                  {
                    "x": 360,
                    "y": 240
                  },
                  {
                    "x": 360,
                    "y": 240
                  }
                ],
                "shaped": true
              },
              "link-vbvyuu": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 616
                },
                "to": {
                  "side": "w",
                  "at": 392
                },
                "corners": [
                  {
                    "x": 683.8186384597069,
                    "y": 616
                  },
                  {
                    "x": 683.8186384597069,
                    "y": 392
                  }
                ],
                "shaped": true
              },
              "link-mr5uav": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 496
                },
                "to": {
                  "side": "w",
                  "at": 384
                },
                "corners": [
                  {
                    "x": 638.263506375433,
                    "y": 496
                  },
                  {
                    "x": 638.263506375433,
                    "y": 384
                  }
                ],
                "shaped": true
              },
              "link-ujfpb5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "s",
                  "at": 716
                },
                "to": {
                  "side": "n",
                  "at": 716
                },
                "shaped": true
              },
              "link-2mnrcu": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 140
                },
                "to": {
                  "side": "w",
                  "at": 140
                },
                "shaped": true
              },
              "link-4v6hw4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "n",
                  "at": 716
                },
                "to": {
                  "side": "s",
                  "at": 716
                },
                "shaped": true
              },
              "link-fk5ew9": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 208
                },
                "to": {
                  "side": "w",
                  "at": 206
                },
                "shaped": true
              },
              "link-nsm9ln": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 275.5
                },
                "to": {
                  "side": "w",
                  "at": 276.5
                },
                "corners": [
                  {
                    "x": 693,
                    "y": 276.5
                  }
                ],
                "shaped": true
              },
              "link-nicmbu": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 142
                },
                "to": {
                  "side": "w",
                  "at": 142
                },
                "shaped": true
              },
              "link-ccwjvt": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 256
                },
                "to": {
                  "side": "w",
                  "at": 160
                },
                "corners": [
                  {
                    "x": 760,
                    "y": 256
                  },
                  {
                    "x": 760,
                    "y": 160
                  },
                  {
                    "x": 752,
                    "y": 160
                  },
                  {
                    "x": 752,
                    "y": 160
                  }
                ],
                "shaped": true
              },
              "link-wqf2t2": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 190
                },
                "to": {
                  "side": "w",
                  "at": 190
                },
                "shaped": true
              },
              "link-550etm": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 248
                },
                "to": {
                  "side": "w",
                  "at": 253
                },
                "corners": [
                  {
                    "x": 1344,
                    "y": 248
                  },
                  {
                    "x": 1344,
                    "y": 253
                  }
                ],
                "shaped": true
              },
              "link-5p11ht": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 313.5
                },
                "to": {
                  "side": "w",
                  "at": 313.5
                },
                "shaped": true
              },
              "link-2dvj2z": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "s",
                  "at": 1416
                },
                "to": {
                  "side": "w",
                  "at": 315
                },
                "corners": [
                  {
                    "x": 1416,
                    "y": 315
                  }
                ],
                "shaped": true
              },
              "link-jsz3s5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 317
                },
                "to": {
                  "side": "s",
                  "at": 1688
                },
                "corners": [
                  {
                    "x": 1688,
                    "y": 317
                  }
                ],
                "shaped": true
              },
              "link-qks78j": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 267
                },
                "to": {
                  "side": "w",
                  "at": 264
                },
                "corners": [
                  {
                    "x": 1888,
                    "y": 264
                  }
                ],
                "shaped": true
              },
              "link-nd63e5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 192
                },
                "to": {
                  "side": "w",
                  "at": 192
                },
                "shaped": true
              },
              "link-v0b4wn": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 228
                },
                "to": {
                  "side": "w",
                  "at": 228
                },
                "shaped": true
              },
              "link-tdarhb": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 266
                },
                "to": {
                  "side": "w",
                  "at": 266
                },
                "shaped": true
              },
              "link-zgjptt": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 478
                },
                "to": {
                  "side": "w",
                  "at": 472
                },
                "corners": [
                  {
                    "x": 1840,
                    "y": 472
                  }
                ],
                "shaped": true
              },
              "link-2s1q99": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 476
                },
                "to": {
                  "side": "w",
                  "at": 476
                },
                "shaped": true
              },
              "link-d3o59e": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 476
                },
                "to": {
                  "side": "w",
                  "at": 476
                },
                "shaped": true
              },
              "link-q3kswo": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 472
                },
                "to": {
                  "side": "w",
                  "at": 476
                },
                "shaped": true
              },
              "link-bqcuqk": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 344
                },
                "to": {
                  "side": "w",
                  "at": 984
                },
                "corners": [
                  {
                    "x": 2208,
                    "y": 344
                  },
                  {
                    "x": 2208,
                    "y": 640
                  },
                  {
                    "x": 1072,
                    "y": 640
                  },
                  {
                    "x": 1072,
                    "y": 984
                  }
                ],
                "shaped": true
              },
              "link-vfa7vf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 340
                },
                "to": {
                  "side": "w",
                  "at": 984
                },
                "corners": [
                  {
                    "x": 2203.3707215475524,
                    "y": 340
                  },
                  {
                    "x": 2203.3707215475524,
                    "y": 639.2217444920523
                  },
                  {
                    "x": 1067.3707215475522,
                    "y": 639.2217444920523
                  },
                  {
                    "x": 1067.3707215475522,
                    "y": 984
                  }
                ],
                "shaped": true
              },
              "link-g99prv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 992
                },
                "to": {
                  "side": "w",
                  "at": 992
                },
                "shaped": true
              },
              "link-06lgy2": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1360
                },
                "to": {
                  "side": "w",
                  "at": 1365
                },
                "shaped": true
              },
              "link-gysfg4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1365
                },
                "to": {
                  "side": "w",
                  "at": 1365
                },
                "shaped": true
              },
              "link-7n1x7m": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1504
                },
                "to": {
                  "side": "w",
                  "at": 1508
                },
                "corners": [
                  {
                    "x": 1344,
                    "y": 1504
                  },
                  {
                    "x": 1344,
                    "y": 1508
                  }
                ],
                "shaped": true
              },
              "link-zb0brn": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 476.86612717583404
                },
                "to": {
                  "side": "w",
                  "at": 464
                },
                "corners": [
                  {
                    "x": 2211.671799678591,
                    "y": 476.86612717583404
                  },
                  {
                    "x": 2211.671799678591,
                    "y": 464
                  }
                ],
                "shaped": true
              },
              "link-cgxbr2": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 478
                },
                "to": {
                  "side": "w",
                  "at": 484
                },
                "corners": [
                  {
                    "x": 2080,
                    "y": 478
                  },
                  {
                    "x": 2080,
                    "y": 484
                  }
                ],
                "shaped": true
              },
              "link-48r35g": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1504
                },
                "to": {
                  "side": "w",
                  "at": 1504
                },
                "shaped": true
              },
              "link-z15hs7": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1360
                },
                "to": {
                  "side": "w",
                  "at": 1360
                },
                "shaped": true
              },
              "link-jccfxa": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 472
                },
                "to": {
                  "side": "w",
                  "at": 478
                },
                "shaped": true
              },
              "link-wxnupy": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 224
                },
                "to": {
                  "side": "e",
                  "at": 224
                },
                "corners": [
                  {
                    "x": 2128,
                    "y": 224
                  },
                  {
                    "x": 2128,
                    "y": 224
                  }
                ],
                "shaped": true
              },
              "link-gj4p1h": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 992
                },
                "to": {
                  "side": "w",
                  "at": 990
                },
                "shaped": true
              },
              "link-ui772l": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 984
                },
                "to": {
                  "side": "w",
                  "at": 984
                },
                "shaped": true
              },
              "link-2gmc23": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 990
                },
                "to": {
                  "side": "w",
                  "at": 990
                },
                "shaped": true
              },
              "link-q2z8vb": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 180
                },
                "to": {
                  "side": "w",
                  "at": 180
                },
                "shaped": true
              },
              "link-inz8zb": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1016
                },
                "to": {
                  "side": "w",
                  "at": 1016
                },
                "shaped": true
              },
              "link-5vfirp": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 960
                },
                "to": {
                  "side": "w",
                  "at": 960
                },
                "shaped": true
              },
              "link-1k20oq": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 868
                },
                "to": {
                  "side": "w",
                  "at": 868
                },
                "shaped": true
              },
              "link-7xeisc": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "s",
                  "at": 3175
                },
                "to": {
                  "side": "n",
                  "at": 3175
                },
                "shaped": true
              },
              "link-d11rxn": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 624
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "shaped": true
              },
              "link-bmll7s": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "n",
                  "at": 2528
                },
                "to": {
                  "side": "w",
                  "at": 584
                },
                "corners": [
                  {
                    "x": 2528,
                    "y": 584
                  }
                ],
                "shaped": true
              },
              "link-q8jodl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 496
                },
                "to": {
                  "side": "w",
                  "at": 856
                },
                "corners": [
                  {
                    "x": 2856,
                    "y": 496
                  },
                  {
                    "x": 2856,
                    "y": 856
                  }
                ],
                "shaped": true
              },
              "link-7zyvge": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1396
                },
                "to": {
                  "side": "w",
                  "at": 1396
                },
                "shaped": true
              },
              "link-wepwap": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1750.5
                },
                "to": {
                  "side": "w",
                  "at": 1750.5
                },
                "shaped": true
              },
              "link-nqyeun": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1934
                },
                "to": {
                  "side": "w",
                  "at": 1981
                },
                "shaped": true
              },
              "link-s33hnm": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1750.5
                },
                "to": {
                  "side": "w",
                  "at": 1941
                },
                "corners": [
                  {
                    "x": 2440,
                    "y": 1750.5
                  },
                  {
                    "x": 2440,
                    "y": 1941
                  }
                ],
                "shaped": true
              },
              "link-eb81ig": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1871
                },
                "to": {
                  "side": "w",
                  "at": 2021
                },
                "corners": [
                  {
                    "x": 2368,
                    "y": 1871
                  },
                  {
                    "x": 2368,
                    "y": 2021
                  }
                ],
                "shaped": true
              },
              "link-q07o1j": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2078.5
                },
                "to": {
                  "side": "w",
                  "at": 2078.5
                },
                "shaped": true
              },
              "link-yg4ydl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 2151
                },
                "to": {
                  "side": "e",
                  "at": 2151
                },
                "shaped": true
              },
              "link-vzu0r6": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 2223
                },
                "to": {
                  "side": "e",
                  "at": 2215
                },
                "shaped": true
              },
              "link-1kvzdv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2223
                },
                "to": {
                  "side": "w",
                  "at": 2223
                },
                "shaped": true
              },
              "link-sqtybl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2224
                },
                "to": {
                  "side": "w",
                  "at": 2232
                },
                "corners": [
                  {
                    "x": 2825,
                    "y": 2224
                  },
                  {
                    "x": 2825,
                    "y": 2232
                  }
                ],
                "shaped": true
              },
              "link-io3fmb": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2224
                },
                "to": {
                  "side": "w",
                  "at": 2224
                },
                "shaped": true
              },
              "link-e9u96l": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 1400
                },
                "to": {
                  "side": "e",
                  "at": 520
                },
                "corners": [
                  {
                    "x": 760,
                    "y": 1400
                  },
                  {
                    "x": 760,
                    "y": 520
                  }
                ],
                "shaped": true
              },
              "link-vexv78": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2656
                },
                "to": {
                  "side": "w",
                  "at": 2660
                },
                "shaped": true
              },
              "link-vjyde5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2660
                },
                "to": {
                  "side": "w",
                  "at": 2660
                },
                "shaped": true
              },
              "link-tinlsq": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2432
                },
                "to": {
                  "side": "w",
                  "at": 2440
                },
                "shaped": true
              },
              "link-36tnn5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2441.5
                },
                "to": {
                  "side": "w",
                  "at": 2441.5
                },
                "shaped": true
              },
              "link-iql1sk": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2448
                },
                "to": {
                  "side": "w",
                  "at": 2536
                },
                "corners": [
                  {
                    "x": 2771,
                    "y": 2448
                  },
                  {
                    "x": 2768,
                    "y": 2536
                  }
                ],
                "shaped": true
              },
              "link-pdirug": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2656
                },
                "to": {
                  "side": "w",
                  "at": 2568
                },
                "corners": [
                  {
                    "x": 2769,
                    "y": 2656
                  },
                  {
                    "x": 2768.784493695556,
                    "y": 2568
                  }
                ],
                "shaped": true
              },
              "link-yct746": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2552
                },
                "to": {
                  "side": "w",
                  "at": 2552
                },
                "corners": [
                  {
                    "x": 3528,
                    "y": 2552
                  },
                  {
                    "x": 3528,
                    "y": 2552
                  }
                ],
                "shaped": true
              },
              "link-szzy7c": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "n",
                  "at": 2896
                },
                "to": {
                  "side": "w",
                  "at": 520
                },
                "corners": [
                  {
                    "x": 2896,
                    "y": 2400
                  },
                  {
                    "x": 2821.8660693807315,
                    "y": 2400
                  },
                  {
                    "x": 2821.8660693807315,
                    "y": 520
                  }
                ],
                "shaped": true
              },
              "link-wj94b9": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 496
                },
                "to": {
                  "side": "w",
                  "at": 496
                },
                "shaped": true
              },
              "link-6i8p4q": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 496
                },
                "to": {
                  "side": "w",
                  "at": 2504
                },
                "corners": [
                  {
                    "x": 290.5365082051949,
                    "y": 496
                  },
                  {
                    "x": 290.5365082051949,
                    "y": 2504.5
                  },
                  {
                    "x": 2304,
                    "y": 2504.5
                  },
                  {
                    "x": 2304,
                    "y": 2504
                  }
                ],
                "shaped": true
              },
              "link-opyljh": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 32
                },
                "to": {
                  "side": "n",
                  "at": 176
                },
                "corners": [
                  {
                    "x": 176,
                    "y": 32
                  }
                ],
                "shaped": true
              },
              "link-4mpm21": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 48
                },
                "to": {
                  "side": "n",
                  "at": 728
                },
                "corners": [
                  {
                    "x": 1086.989716951174,
                    "y": 48
                  },
                  {
                    "x": 1086.989716951174,
                    "y": 47.69546491829644
                  },
                  {
                    "x": 728,
                    "y": 47.69546491829644
                  }
                ],
                "shaped": true
              },
              "link-mkru94": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 616
                },
                "to": {
                  "side": "w",
                  "at": 2536
                },
                "corners": [
                  {
                    "x": 541.3745723858929,
                    "y": 616
                  },
                  {
                    "x": 541.3745723858929,
                    "y": 2536
                  }
                ],
                "shaped": true
              }
            },
            "strokes": {
              "link-nsm9ln": {
                "color": "#202124",
                "dash": "",
                "arrow": "end"
              },
              "link-bqcuqk": {
                "color": "#1b4f9c",
                "dash": ""
              },
              "link-plwj8e": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-fk5ew9": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ccwjvt": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-wqf2t2": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-nicmbu": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-nd63e5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-mr5uav": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-v0b4wn": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-550etm": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-2dvj2z": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-jsz3s5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-tdarhb": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-qks78j": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-vfa7vf": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-zb0brn": {
                "color": "#202124",
                "dash": "",
                "arrow": "end"
              },
              "link-zgjptt": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-d3o59e": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-2s1q99": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-q3kswo": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-g99prv": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-gysfg4": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-06lgy2": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-z15hs7": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7n1x7m": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-w4srff": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-48r35g": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-wxnupy": {
                "color": "#00b0f0",
                "dash": "5 4"
              },
              "link-jccfxa": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ui772l": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-gj4p1h": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-2gmc23": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-q2z8vb": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-inz8zb": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-5vfirp": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-1k20oq": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-d11rxn": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-bmll7s": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-q8jodl": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7zyvge": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-wepwap": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-nqyeun": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-s33hnm": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-eb81ig": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-q07o1j": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-q7u039": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-l9m5vg": {
                "color": "#00b0f0",
                "dash": "",
                "arrow": "none"
              },
              "link-yg4ydl": {
                "color": "#00b0f0",
                "dash": "",
                "arrow": "none"
              },
              "link-vzu0r6": {
                "color": "#00b0f0",
                "dash": "",
                "arrow": "none"
              },
              "link-1kvzdv": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-sqtybl": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-io3fmb": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-e9u96l": {
                "color": "#00b0f0",
                "dash": "",
                "arrow": "start"
              },
              "link-vexv78": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-vjyde5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-tinlsq": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-36tnn5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-iql1sk": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-pdirug": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-yct746": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-szzy7c": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-6i8p4q": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-wj94b9": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-opyljh": {
                "color": "#00b0f0",
                "dash": "7 4"
              },
              "link-4mpm21": {
                "color": "#00b0f0",
                "dash": "7 4"
              },
              "link-mkru94": {
                "color": "#00b0f0",
                "dash": ""
              }
            },
            "links": [
              {
                "id": "link-plwj8e",
                "from": "mark-8c904x",
                "to": "mark-0gp9ew",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-mr5uav",
                "from": "mark-8c904x",
                "to": "mark-1nh6ba",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-fk5ew9",
                "from": "mark-0i8g1q",
                "to": "mark-nymkn9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-nsm9ln",
                "from": "mark-ul5awm",
                "to": "mark-t2bqs3",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-nicmbu",
                "from": "mark-jhs7te",
                "to": "mark-ta38dv",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-wqf2t2",
                "from": "mark-jhs7te",
                "to": "mark-vbedl4",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-nd63e5",
                "from": "mark-0gp9ew",
                "to": "mark-1nh6ba",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ccwjvt",
                "from": "mark-hn1x5x",
                "to": "mark-jhs7te",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-550etm",
                "from": "mark-hco5t6",
                "to": "mark-battxc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5p11ht",
                "from": "mark-c01t6n",
                "to": "mark-9b48pb",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-2dvj2z",
                "from": "mark-battxc",
                "to": "mark-t9v3rm",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-v0b4wn",
                "from": "mark-zyyknu",
                "to": "mark-fhlrpd",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-jsz3s5",
                "from": "mark-t9v3rm",
                "to": "mark-fhlrpd",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-tdarhb",
                "from": "mark-fhlrpd",
                "to": "mark-koc1qu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-qks78j",
                "from": "mark-koc1qu",
                "to": "mark-luwfps",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-q3kswo",
                "from": "mark-00bs3n",
                "to": "mark-hnx918",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-2s1q99",
                "from": "mark-hnx918",
                "to": "mark-xnrhw7",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-d3o59e",
                "from": "mark-xnrhw7",
                "to": "mark-5xm2un",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-zgjptt",
                "from": "mark-5xm2un",
                "to": "mark-64pxf5",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vfa7vf",
                "from": "mark-1nh6ba",
                "to": "mark-kwspaw",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-06lgy2",
                "from": "mark-pllg2o",
                "to": "mark-u5czdc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-gysfg4",
                "from": "mark-u5czdc",
                "to": "mark-h99muc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7n1x7m",
                "from": "mark-vg1ww4",
                "to": "mark-en9snt",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-w4srff",
                "from": "mark-en9snt",
                "to": "mark-5870wu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-z15hs7",
                "from": "mark-h99muc",
                "to": "mark-z7kc9w",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-48r35g",
                "from": "mark-5870wu",
                "to": "mark-z7kc9w",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-jccfxa",
                "from": "mark-64pxf5",
                "to": "mark-qloh32",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-wxnupy",
                "from": "mark-gaox33",
                "to": "mark-1nh6ba",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-gj4p1h",
                "from": "mark-7m6z0r",
                "to": "mark-r0gxei",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-2gmc23",
                "from": "mark-r0gxei",
                "to": "mark-k5qxjh",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-q2z8vb",
                "from": "mark-li8djf",
                "to": "mark-tv6c21",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-inz8zb",
                "from": "mark-k5qxjh",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5vfirp",
                "from": "mark-k5qxjh",
                "to": "mark-hgtypn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-1k20oq",
                "from": "mark-hgtypn",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-d11rxn",
                "from": "mark-f8s00a",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-bmll7s",
                "from": "mark-k5qxjh",
                "to": "mark-f8s00a",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-q8jodl",
                "from": "mark-qloh32",
                "to": "mark-hgtypn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7zyvge",
                "from": "mark-s9t3ko",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-wepwap",
                "from": "mark-h75hj4",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-nqyeun",
                "from": "mark-olit0y",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-s33hnm",
                "from": "mark-h75hj4",
                "to": "mark-olit0y",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-eb81ig",
                "from": "mark-ts3aqn",
                "to": "mark-xuvwnd",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-q07o1j",
                "from": "mark-ckz7on",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-q7u039",
                "from": "mark-feq8vb",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-l9m5vg",
                "from": "mark-ckz7on",
                "to": "mark-f82m5m",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-yg4ydl",
                "from": "mark-feq8vb",
                "to": "mark-f82m5m",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vzu0r6",
                "from": "mark-zckb0g",
                "to": "mark-f82m5m",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-1kvzdv",
                "from": "mark-zckb0g",
                "to": "mark-k242r0",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-sqtybl",
                "from": "mark-k242r0",
                "to": "mark-i336ti",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-io3fmb",
                "from": "mark-i336ti",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-e9u96l",
                "from": "mark-s9t3ko",
                "to": "mark-8c904x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-wvh0wm",
                "from": "mark-vewtvm",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vexv78",
                "from": "mark-yw239s",
                "to": "mark-w54w7l",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vjyde5",
                "from": "mark-w54w7l",
                "to": "mark-y4n076",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-tinlsq",
                "from": "mark-n8fb3m",
                "to": "mark-pi6n8r",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-36tnn5",
                "from": "mark-d6y60l",
                "to": "mark-92e9pa",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-iql1sk",
                "from": "mark-92e9pa",
                "to": "mark-6dnjmz",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-pdirug",
                "from": "mark-y4n076",
                "to": "mark-6dnjmz",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-yct746",
                "from": "mark-6dnjmz",
                "to": "mark-gaox33",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-szzy7c",
                "from": "mark-6dnjmz",
                "to": "mark-f8s00a",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-opyljh",
                "from": "mark-olhoui",
                "to": "mark-8c904x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-4mpm21",
                "from": "mark-olhoui",
                "to": "mark-0gp9ew",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-mkru94",
                "from": "mark-8c904x",
                "to": "mark-vewtvm",
                "kind": "material",
                "label": ""
              }
            ],
            "stack": {
              "back": [
                "mark-1nh6ba",
                "mark-t9v3rm",
                "mark-zyyknu",
                "mark-0gp9ew",
                "mark-hn1x5x"
              ],
              "front": []
            },
            "icons": {},
            "poses": {},
            "fixed": {
              "mark-1nh6ba": true,
              "mark-1t866c": true,
              "mark-kwspaw": true,
              "mark-goewf4": true,
              "mark-vewtvm": true
            },
            "canvas": {
              "x": 0,
              "y": -40,
              "width": 3648,
              "height": 2832
            }
          },
          "versions": []
        }
      ]
    },
    {
      "id": "folder-sample",
      "name": "Sample",
      "mifas": [
        {
          "id": "mifa-table-layout",
          "document": {
            "project": {
              "name": "Table layout",
              "plant": "Sample",
              "shop": "Inbound",
              "scenario": "Current",
              "rate": "",
              "shifts": "",
              "perDay": "",
              "diversity": "",
              "updated": ""
            },
            "flows": [
              {
                "id": "f-sample-sb",
                "flowNumber": "1",
                "building": "Inbound",
                "packaging": "SB",
                "supplier": "Boxes",
                "direct": false,
                "dock": "1",
                "transportTruck": "Truck",
                "unloadingBuffer": false,
                "bufferNumber": "",
                "transportToWarehouse": "Forklift",
                "warehouse": "1",
                "kitting": false,
                "kitNumber": "",
                "transportToKitting": "",
                "sequencing": true,
                "sequencingNumber": "1",
                "transportToSequencing": "Forklift",
                "transportKitToLine": "",
                "transportSeqToLine": "Tugger",
                "productionLine": "Assembly",
                "emptiesFromLine": "Tugger",
                "emptiesFromSequencing": "",
                "emptiesFromKitting": "",
                "emptiesStore": "1",
                "emptiesDock": "",
                "trigger": "Call box",
                "system": "WMS"
              },
              {
                "id": "f-sample-lv",
                "flowNumber": "2",
                "building": "Inbound",
                "packaging": "LV",
                "supplier": "Containers",
                "direct": false,
                "dock": "1",
                "transportTruck": "Truck",
                "unloadingBuffer": false,
                "bufferNumber": "",
                "transportToWarehouse": "Forklift",
                "warehouse": "1",
                "kitting": true,
                "kitNumber": "1",
                "transportToKitting": "Forklift",
                "sequencing": false,
                "sequencingNumber": "",
                "transportToSequencing": "",
                "transportKitToLine": "Tugger",
                "transportSeqToLine": "",
                "productionLine": "Assembly",
                "emptiesFromLine": "Tugger",
                "emptiesFromSequencing": "",
                "emptiesFromKitting": "",
                "emptiesStore": "2",
                "emptiesDock": "3",
                "trigger": "Kanban",
                "system": "WMS"
              }
            ],
            "positions": {},
            "glyphs": {},
            "marks": [],
            "sizes": {},
            "bends": {},
            "strokes": {},
            "links": [],
            "stack": {
              "back": [],
              "front": []
            },
            "icons": {},
            "poses": {}
          },
          "versions": []
        }
      ]
    },
    {
      "id": "folder-stephan",
      "name": "Eisenach",
      "mifas": [
        {
          "id": "mifa-stephan",
          "document": {
            "project": {
              "name": "Stephan",
              "plant": "",
              "shop": "",
              "scenario": "Current",
              "rate": "",
              "shifts": "",
              "perDay": "",
              "diversity": "",
              "updated": ""
            },
            "flows": [],
            "positions": {},
            "glyphs": {},
            "marks": [
              {
                "id": "mark-ajgwrf",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": -72,
                "y": 112,
                "width": 132,
                "height": 102,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-3t4cnp",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": -6,
                "y": 136,
                "width": 51,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-ykr3q2",
                "name": "E100\n",
                "symbol": "rectangle",
                "x": 539,
                "y": 56,
                "width": 66,
                "height": 73,
                "shape": "text",
                "color": "#c5221f",
                "bold": true,
                "font": 29
              },
              {
                "id": "mark-b2sqfg",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 424,
                "y": 240,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-3f8t99",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 112,
                "y": 120,
                "width": 81,
                "height": 27,
                "artwork": "materials-truck-mixed-full"
              },
              {
                "id": "mark-j6xmcd",
                "name": "DOCK 1W1 (101-106)",
                "symbol": "rectangle",
                "x": 393,
                "y": 206,
                "width": 104,
                "height": 14,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-lpq0o3",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 514,
                "y": 225,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-vi3fai",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 616,
                "y": 206,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-93q5aj",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 616,
                "y": 232,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-3kh6i8",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 620,
                "y": 211,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-by938s",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 648,
                "y": 239,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-m45eik",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 646,
                "y": 211,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-doiprv",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 619,
                "y": 238,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-dpaf11",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 562,
                "y": 225,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-fl9py6",
                "name": "Are there some common buffers for the docks?",
                "symbol": "rectangle",
                "x": 580,
                "y": 172,
                "width": 167,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-eff99p",
                "name": "",
                "symbol": "rectangle",
                "x": 880,
                "y": 544,
                "width": 200,
                "height": 176,
                "shape": "rectangle"
              },
              {
                "id": "mark-986io3",
                "name": "Small Boxes \nRecieving Storage\n",
                "symbol": "rectangle",
                "x": 929,
                "y": 550,
                "width": 111,
                "height": 53,
                "shape": "text"
              },
              {
                "id": "mark-vg237z",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 920,
                "y": 648,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-4dp1gt",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 888,
                "y": 600,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-9eosq1",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 952,
                "y": 600,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-393h82",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 1016,
                "y": 600,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-jm9y2x",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 893,
                "y": 609,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ylo0y5",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 893,
                "y": 648,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-xn4odw",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 920,
                "y": 609,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-sy4yf2",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 920,
                "y": 687,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-it84qh",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 893,
                "y": 687,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-mktvji",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 920,
                "y": 609,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-uowbk6",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 957,
                "y": 610,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-vulcj0",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 957,
                "y": 649,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-j7zqr6",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 984,
                "y": 688,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-z6d78h",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 957,
                "y": 688,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-735g9y",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 984,
                "y": 610,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-z0affg",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 984,
                "y": 649,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-x0olli",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1021,
                "y": 610,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-so5g91",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1021,
                "y": 649,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-31laj6",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1048,
                "y": 688,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-evbl7c",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1021,
                "y": 688,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-itttid",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1048,
                "y": 610,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-mwi6h3",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1048,
                "y": 649,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-qcch3t",
                "name": "",
                "symbol": "rectangle",
                "x": 824,
                "y": 768,
                "width": 32,
                "height": 32,
                "shape": "ellipse",
                "fill": "#00ff00",
                "weight": 0
              },
              {
                "id": "mark-ingmma",
                "name": "SMALL BOXES\n",
                "symbol": "rectangle",
                "x": 872,
                "y": 772,
                "width": 69,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-ghhvm8",
                "name": "Production line in sequences",
                "symbol": "rectangle",
                "x": 2856,
                "y": 88,
                "width": 48,
                "height": 936,
                "artwork": "process-production-line-in-sequences"
              },
              {
                "id": "mark-smx9kd",
                "name": "Do we have kiting and sequencing?",
                "symbol": "rectangle",
                "x": 1160,
                "y": 704,
                "width": 125,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-8e06um",
                "name": "Logistics area",
                "symbol": "rectangle",
                "x": 1168,
                "y": 808,
                "width": 208,
                "height": 104,
                "artwork": "process-logistics-area"
              },
              {
                "id": "mark-rjpmap",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 1744,
                "y": 24,
                "width": 1176,
                "height": 1320,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-4lpo09",
                "name": "E50/E70\n",
                "symbol": "rectangle",
                "x": 2053,
                "y": 56,
                "width": 111,
                "height": 73,
                "shape": "text",
                "color": "#c5221f",
                "bold": true,
                "font": 29
              },
              {
                "id": "mark-j5s3s9",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 504,
                "y": 24,
                "width": 1096,
                "height": 1040,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-zvhc37",
                "name": "TUNNEL",
                "symbol": "rectangle",
                "x": 1635,
                "y": 344,
                "width": 73,
                "height": 22,
                "shape": "text",
                "bold": true,
                "font": 18
              },
              {
                "id": "mark-brpgia",
                "name": "",
                "symbol": "rectangle",
                "x": 1600,
                "y": 328,
                "width": 144,
                "height": 560,
                "shape": "rectangle",
                "fill": "#ebebeb"
              },
              {
                "id": "mark-36r3lk",
                "name": "LV EMPTIES\n",
                "symbol": "rectangle",
                "x": 1232,
                "y": 818,
                "width": 77,
                "height": 35,
                "shape": "text",
                "bold": true
              },
              {
                "id": "mark-ljit96",
                "name": "Removing and sorting\n",
                "symbol": "rectangle",
                "x": 1214,
                "y": 834,
                "width": 107,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-ooin0u",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 64,
                "y": 936,
                "width": 288,
                "height": 208,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-nks2b8",
                "name": "TENT\n",
                "symbol": "rectangle",
                "x": 88,
                "y": 968,
                "width": 74,
                "height": 72,
                "shape": "text",
                "color": "#c5221f",
                "bold": true,
                "font": 29
              },
              {
                "id": "mark-p4o8w7",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 1227,
                "y": 867,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-j0e8cq",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 75,
                "y": 1011,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-say10g",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 75,
                "y": 1053,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-emyc5a",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 75,
                "y": 1095,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-ivsus3",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 120,
                "y": 1011,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-prp9wl",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 120,
                "y": 1053,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-nszuo7",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 120,
                "y": 1095,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-jn3tpm",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 165,
                "y": 1011,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-53u793",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 165,
                "y": 1053,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-audnf5",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 165,
                "y": 1095,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-dj0671",
                "name": "Truck, mixed empty",
                "symbol": "rectangle",
                "x": -96,
                "y": 1032,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-empty",
                "flip": true
              },
              {
                "id": "mark-yp4aff",
                "name": "Small Boxes delivered by Forklift empty",
                "symbol": "rectangle",
                "x": 2,
                "y": 1011,
                "width": 48,
                "height": 19,
                "artwork": "materials-forklift-sb-empty"
              },
              {
                "id": "mark-gb5bis",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 527,
                "y": 248,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-3osgc6",
                "name": "",
                "symbol": "rectangle",
                "x": 1244,
                "y": 581,
                "width": 184,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-myqcxp",
                "name": "SUPERMARKET\nE100\n",
                "symbol": "rectangle",
                "x": 1293,
                "y": 591,
                "width": 93,
                "height": 53,
                "shape": "text"
              },
              {
                "id": "mark-88s5rq",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1285,
                "y": 637,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-1eld5g",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1258,
                "y": 637,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-6h1t51",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1339,
                "y": 637,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-dkqpkl",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1312,
                "y": 637,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-oi6d06",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1394,
                "y": 637,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-2gg5mc",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1367,
                "y": 637,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-2oqn1g",
                "name": "Ground and groundfloor rack\n",
                "symbol": "rectangle",
                "x": 1282,
                "y": 669,
                "width": 117,
                "height": 29,
                "shape": "text",
                "runs": [
                  {
                    "text": "Ground and groundfloor rack",
                    "font": 9
                  },
                  {
                    "text": "\n"
                  }
                ]
              },
              {
                "id": "mark-hj6twk",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1136,
                "y": 600,
                "width": 48,
                "height": 19,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-u9zzfv",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 782,
                "y": 594,
                "width": 48,
                "height": 19,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-esvc12",
                "name": "",
                "symbol": "rectangle",
                "x": 880,
                "y": 334,
                "width": 200,
                "height": 176,
                "shape": "rectangle"
              },
              {
                "id": "mark-hzhgb1",
                "name": "Large Volume Storage\nWG1\n",
                "symbol": "rectangle",
                "x": 916,
                "y": 340,
                "width": 137,
                "height": 53,
                "shape": "text"
              },
              {
                "id": "mark-is7td6",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 888,
                "y": 390,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-p13ck7",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 952,
                "y": 390,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-kllsak",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 1016,
                "y": 390,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-pmankn",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 892,
                "y": 402,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-91msfn",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 918,
                "y": 402,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ix0qjg",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 892,
                "y": 440,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-hxh0r4",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 918,
                "y": 440,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-l6y9az",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 892,
                "y": 479,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-qrbywl",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 918,
                "y": 479,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-xhe02x",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 956,
                "y": 402,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ya4hqt",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 982,
                "y": 402,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-l2etj3",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 956,
                "y": 440,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-c0onew",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 982,
                "y": 440,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-mplfm4",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 956,
                "y": 480,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-8eyevi",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 982,
                "y": 480,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-mjnvx8",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1020,
                "y": 480,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-kral3y",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1046,
                "y": 480,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-hed4yx",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1020,
                "y": 440,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-k1usvo",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1046,
                "y": 440,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-xe6oto",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1020,
                "y": 402,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-1bf90i",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1046,
                "y": 402,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-bag8aj",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1141,
                "y": 391,
                "width": 40,
                "height": 18,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-27hxbd",
                "name": "Do we have kiting and sequencing?",
                "symbol": "rectangle",
                "x": 1336,
                "y": 392,
                "width": 125,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-amvnrs",
                "name": "",
                "symbol": "rectangle",
                "x": 824,
                "y": 255,
                "width": 32,
                "height": 32,
                "shape": "ellipse",
                "fill": "#00b0f0",
                "weight": 0
              },
              {
                "id": "mark-0k3x4m",
                "name": "LARGE VOLUME\n",
                "symbol": "rectangle",
                "x": 870,
                "y": 259,
                "width": 78,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-qmanzd",
                "name": "IT",
                "symbol": "it",
                "x": 1272,
                "y": 88,
                "width": 128,
                "height": 76
              },
              {
                "id": "mark-28d217",
                "name": "Call Box",
                "symbol": "rectangle",
                "x": 1188,
                "y": 97,
                "width": 50,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-qku8vk",
                "name": "eKanban",
                "symbol": "rectangle",
                "x": 1412,
                "y": 96,
                "width": 54,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-rqyltf",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 210,
                "y": 1010,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-aee7wy",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 210,
                "y": 1053,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-z12t1o",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 210,
                "y": 1095,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-nwbd5e",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 257,
                "y": 1010,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-iytxzt",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 257,
                "y": 1053,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-x2fisl",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 257,
                "y": 1095,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-xziux2",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 304,
                "y": 1010,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-86siv6",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 304,
                "y": 1053,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-kgz1bx",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 304,
                "y": 1095,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-r8rnvt",
                "name": "",
                "symbol": "rectangle",
                "x": 2544,
                "y": 504,
                "width": 128,
                "height": 72,
                "shape": "rectangle"
              },
              {
                "id": "mark-avdg2y",
                "name": "POM Kitting",
                "symbol": "rectangle",
                "x": 2568,
                "y": 504,
                "width": 76,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-z2qaqi",
                "name": "Small Boxes delivered by shelf carts full",
                "symbol": "rectangle",
                "x": 1752,
                "y": 440,
                "width": 133,
                "height": 28,
                "artwork": "material-small-boxes-delivered-by-shelf-carts-full"
              },
              {
                "id": "mark-sdsx29",
                "name": "Small Boxes delivered by shelf carts full",
                "symbol": "rectangle",
                "x": 1600,
                "y": 592,
                "width": 133,
                "height": 28,
                "artwork": "material-small-boxes-delivered-by-shelf-carts-full"
              },
              {
                "id": "mark-tb6hpn",
                "name": "Small Boxes delivered by shelf carts empty",
                "symbol": "rectangle",
                "x": 1715,
                "y": 592,
                "width": 28,
                "height": 133,
                "artwork": "material-small-boxes-delivered-by-shelf-carts-empty",
                "turn": 270
              },
              {
                "id": "mark-vpk3fi",
                "name": "Small Boxes delivered by shelf carts empty",
                "symbol": "rectangle",
                "x": 2016,
                "y": 824,
                "width": 133,
                "height": 28,
                "artwork": "material-small-boxes-delivered-by-shelf-carts-empty"
              },
              {
                "id": "mark-jjpx7b",
                "name": "Transfert by AGC",
                "symbol": "rectangle",
                "x": 2024,
                "y": 512,
                "width": 33,
                "height": 37,
                "artwork": "materials-agc-transfer"
              },
              {
                "id": "mark-odgle5",
                "name": "man-handled transfert",
                "symbol": "rectangle",
                "x": 2032,
                "y": 556,
                "width": 27,
                "height": 37,
                "artwork": "materials-man-transfer"
              },
              {
                "id": "mark-xeq8wj",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1136,
                "y": 504,
                "width": 40,
                "height": 18,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-zr0zp5",
                "name": "Big Container delivered by Forklift empty",
                "symbol": "rectangle",
                "x": 2088,
                "y": 803,
                "width": 48,
                "height": 22,
                "artwork": "material-big-container-delivered-by-forklift-empty"
              },
              {
                "id": "mark-ors36j",
                "name": "",
                "symbol": "rectangle",
                "x": 1792,
                "y": 856,
                "width": 200,
                "height": 176,
                "shape": "rectangle"
              },
              {
                "id": "mark-4xwdaw",
                "name": "LV High Bay Rack E50\nHRL\n",
                "symbol": "rectangle",
                "x": 1835,
                "y": 862,
                "width": 133,
                "height": 53,
                "shape": "text"
              },
              {
                "id": "mark-gvjx4a",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 1800,
                "y": 912,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-0qhc3m",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 1864,
                "y": 912,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-9tr6wr",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 1928,
                "y": 912,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-7wl8h1",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1804,
                "y": 924,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-awkfo3",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1830,
                "y": 924,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-hem2mv",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1804,
                "y": 962,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-051egg",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1830,
                "y": 962,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-2mxovm",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1804,
                "y": 1001,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-gqjx2u",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1830,
                "y": 1001,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ucq5pl",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1868,
                "y": 924,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-2u4uhz",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1894,
                "y": 924,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-v5z291",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1868,
                "y": 962,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-r3k992",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1894,
                "y": 962,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-je0e9z",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1868,
                "y": 1002,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-xvlphy",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1894,
                "y": 1002,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-iz6k07",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1932,
                "y": 1002,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-opxz31",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1958,
                "y": 1002,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-0j1zem",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1932,
                "y": 962,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-8ro721",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1958,
                "y": 962,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-xmbbxq",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1932,
                "y": 924,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-iyq4uq",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1958,
                "y": 924,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-cfnqo8",
                "name": "Transfert by AGC",
                "symbol": "rectangle",
                "x": 1120,
                "y": 176,
                "width": 33,
                "height": 37,
                "artwork": "materials-agc-transfer"
              },
              {
                "id": "mark-20z7ro",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1856,
                "y": 704,
                "width": 18,
                "height": 40,
                "artwork": "material-big-container-delivered-by-forklift-full",
                "turn": 270
              },
              {
                "id": "mark-v8ao7l",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 1664,
                "y": 1256,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-ehzyko",
                "name": "Dock 5S1",
                "symbol": "rectangle",
                "x": 1664,
                "y": 1222,
                "width": 46,
                "height": 14,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-iar4q3",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1754,
                "y": 1241,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-c43gvb",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1856,
                "y": 1222,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-uic9ra",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 1856,
                "y": 1248,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-flbx4v",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1860,
                "y": 1227,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-5xjn6k",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1888,
                "y": 1255,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-107bvb",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1886,
                "y": 1227,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-jprugv",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1859,
                "y": 1254,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-scf2nl",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1802,
                "y": 1241,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-3vcb7d",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 1767,
                "y": 1264,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-m7denv",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 1856,
                "y": 1104,
                "width": 18,
                "height": 40,
                "artwork": "material-big-container-delivered-by-forklift-full",
                "turn": 270
              },
              {
                "id": "mark-crow3q",
                "name": "",
                "symbol": "rectangle",
                "x": 1957,
                "y": 1066,
                "width": 200,
                "height": 176,
                "shape": "rectangle"
              },
              {
                "id": "mark-z4i4yz",
                "name": "LV Ground Storage\nWG5\n",
                "symbol": "rectangle",
                "x": 2013,
                "y": 1072,
                "width": 117,
                "height": 53,
                "shape": "text"
              },
              {
                "id": "mark-vtak7j",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 1965,
                "y": 1122,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-ylcifr",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 2029,
                "y": 1122,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-kzd2hm",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 2093,
                "y": 1122,
                "width": 59,
                "height": 112,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-bhf1xj",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1969,
                "y": 1134,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ktew5l",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1995,
                "y": 1134,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-5ocybf",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1969,
                "y": 1172,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-8ub3b7",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1995,
                "y": 1172,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-36tclh",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1969,
                "y": 1211,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-fdmpeq",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1995,
                "y": 1211,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-fi0fw1",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2033,
                "y": 1134,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-9c635a",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2059,
                "y": 1134,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-piposw",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2033,
                "y": 1172,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-8rahe3",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2059,
                "y": 1172,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-1yc0zp",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2033,
                "y": 1212,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-yzguf1",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2059,
                "y": 1212,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-txxpxo",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2097,
                "y": 1212,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-0e2czu",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2123,
                "y": 1212,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-qsuzb5",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2097,
                "y": 1172,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-jwxd31",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2123,
                "y": 1172,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-lebt3u",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2097,
                "y": 1134,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-orni93",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 2123,
                "y": 1134,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-fgstcg",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 2022,
                "y": 896,
                "width": 18,
                "height": 40,
                "artwork": "material-big-container-delivered-by-forklift-full",
                "turn": 270
              },
              {
                "id": "mark-bbbfvc",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 423,
                "y": 986,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-emjlbv",
                "name": "TRACK 13",
                "symbol": "rectangle",
                "x": 423,
                "y": 952,
                "width": 48,
                "height": 14,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-hmymk5",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 513,
                "y": 971,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-7adsrw",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 561,
                "y": 971,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-2z9x7i",
                "name": "Logistics area",
                "symbol": "rectangle",
                "x": 1176,
                "y": 936,
                "width": 208,
                "height": 104,
                "artwork": "process-logistics-area"
              },
              {
                "id": "mark-4229ha",
                "name": "SB EMPTIES\n",
                "symbol": "rectangle",
                "x": 1237,
                "y": 946,
                "width": 79,
                "height": 35,
                "shape": "text",
                "bold": true
              },
              {
                "id": "mark-1zounm",
                "name": "Removing and sorting\n",
                "symbol": "rectangle",
                "x": 1222,
                "y": 962,
                "width": 107,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-2w66rv",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 1187,
                "y": 994,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-m086gu",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 1235,
                "y": 994,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-1u87po",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 1283,
                "y": 994,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-obghaa",
                "name": "Small Boxes (Pallet) empty",
                "symbol": "rectangle",
                "x": 1331,
                "y": 995,
                "width": 40,
                "height": 37,
                "artwork": "inventories-small-boxes-pallet-empty"
              },
              {
                "id": "mark-e89d9a",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 1176,
                "y": 866,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-zr9fii",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 1279,
                "y": 867,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-3t9ig5",
                "name": "Big Contailner or Large Volume empty",
                "symbol": "rectangle",
                "x": 1328,
                "y": 867,
                "width": 40,
                "height": 30,
                "artwork": "inventories-big-contailner-or-large-volume-empty"
              },
              {
                "id": "mark-tmx6ph",
                "name": "Big Container delivered by Forklift empty",
                "symbol": "rectangle",
                "x": 1816,
                "y": 640,
                "width": 22,
                "height": 48,
                "artwork": "material-big-container-delivered-by-forklift-empty",
                "turn": 270
              },
              {
                "id": "mark-ftuxdx",
                "name": "",
                "symbol": "rectangle",
                "x": 2344,
                "y": 344,
                "width": 128,
                "height": 72,
                "shape": "rectangle"
              },
              {
                "id": "mark-yz3brt",
                "name": "",
                "symbol": "rectangle",
                "x": 2544,
                "y": 344,
                "width": 128,
                "height": 72,
                "shape": "rectangle"
              },
              {
                "id": "mark-useuad",
                "name": "Door Kitting",
                "symbol": "rectangle",
                "x": 2553,
                "y": 352,
                "width": 76,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-jq8385",
                "name": "Sequence Door Panels",
                "symbol": "rectangle",
                "x": 2339,
                "y": 368,
                "width": 138,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-3nsjug",
                "name": "",
                "symbol": "rectangle",
                "x": 2544,
                "y": 240,
                "width": 128,
                "height": 72,
                "shape": "rectangle"
              },
              {
                "id": "mark-dbhjbf",
                "name": "Cockpit Kitting",
                "symbol": "rectangle",
                "x": 2548,
                "y": 248,
                "width": 92,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-ujd88u",
                "name": "",
                "symbol": "rectangle",
                "x": 2544,
                "y": 152,
                "width": 128,
                "height": 72,
                "shape": "rectangle"
              },
              {
                "id": "mark-9oj9q7",
                "name": "Tailgate Line",
                "symbol": "rectangle",
                "x": 2570,
                "y": 152,
                "width": 77,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-u1vdiv",
                "name": "",
                "symbol": "rectangle",
                "x": 2512,
                "y": 856,
                "width": 128,
                "height": 72,
                "shape": "rectangle"
              },
              {
                "id": "mark-68mczg",
                "name": "EDU Kitting",
                "symbol": "rectangle",
                "x": 2529,
                "y": 864,
                "width": 71,
                "height": 18,
                "shape": "text"
              },
              {
                "id": "mark-vyn7d2",
                "name": "",
                "symbol": "rectangle",
                "x": 2568,
                "y": 944,
                "width": 128,
                "height": 72,
                "shape": "rectangle"
              },
              {
                "id": "mark-5pgvfn",
                "name": "Battery Workshop",
                "symbol": "rectangle",
                "x": 2582,
                "y": 944,
                "width": 111,
                "height": 18,
                "shape": "text"
              }
            ],
            "sizes": {},
            "bends": {
              "link-led4ic": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 160
                },
                "to": {
                  "side": "w",
                  "at": 252
                },
                "corners": [
                  {
                    "x": 212,
                    "y": 160
                  },
                  {
                    "x": 212,
                    "y": 252
                  },
                  {
                    "x": 208,
                    "y": 252
                  },
                  {
                    "x": 208,
                    "y": 252
                  }
                ],
                "shaped": true
              },
              "link-bc3edg": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 160
                },
                "to": {
                  "side": "w",
                  "at": 392
                },
                "corners": [
                  {
                    "x": 212,
                    "y": 160
                  },
                  {
                    "x": 212,
                    "y": 392
                  }
                ],
                "shaped": true
              },
              "link-e8f0wn": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 160
                },
                "to": {
                  "side": "w",
                  "at": 512
                },
                "corners": [
                  {
                    "x": 212,
                    "y": 160
                  },
                  {
                    "x": 212,
                    "y": 512
                  }
                ],
                "shaped": true
              },
              "link-ix8z08": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 160
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "corners": [
                  {
                    "x": 212,
                    "y": 160
                  },
                  {
                    "x": 212,
                    "y": 624
                  }
                ],
                "shaped": true
              },
              "link-l1kwtw": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 160
                },
                "to": {
                  "side": "w",
                  "at": 736
                },
                "corners": [
                  {
                    "x": 212,
                    "y": 160
                  },
                  {
                    "x": 212,
                    "y": 736
                  }
                ],
                "shaped": true
              },
              "link-kal6ig": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 160
                },
                "to": {
                  "side": "w",
                  "at": 840
                },
                "corners": [
                  {
                    "x": 212,
                    "y": 160
                  },
                  {
                    "x": 212,
                    "y": 840
                  }
                ],
                "shaped": true
              },
              "link-m43nmz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 248
                },
                "to": {
                  "side": "w",
                  "at": 248
                },
                "shaped": true
              },
              "link-774ydz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 392
                },
                "to": {
                  "side": "w",
                  "at": 392
                },
                "shaped": true
              },
              "link-nfw19b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 504
                },
                "to": {
                  "side": "w",
                  "at": 512
                },
                "corners": [
                  {
                    "x": 520,
                    "y": 504
                  },
                  {
                    "x": 520,
                    "y": 512
                  }
                ],
                "shaped": true
              },
              "link-1bhv9x": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 624
                },
                "to": {
                  "side": "w",
                  "at": 616
                },
                "corners": [
                  {
                    "x": 520,
                    "y": 624
                  },
                  {
                    "x": 520,
                    "y": 616
                  }
                ],
                "shaped": true
              },
              "link-9rcqxd": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 736
                },
                "to": {
                  "side": "w",
                  "at": 736
                },
                "shaped": true
              },
              "link-ws5j9p": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 840
                },
                "to": {
                  "side": "w",
                  "at": 840
                },
                "shaped": true
              },
              "link-wz9hii": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 248
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "corners": [
                  {
                    "x": 728,
                    "y": 248
                  },
                  {
                    "x": 728,
                    "y": 624
                  }
                ],
                "shaped": true
              },
              "link-pldkb6": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 384
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "corners": [
                  {
                    "x": 728,
                    "y": 384
                  },
                  {
                    "x": 728,
                    "y": 624
                  }
                ],
                "shaped": true
              },
              "link-ogatut": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 504
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "corners": [
                  {
                    "x": 728,
                    "y": 504
                  },
                  {
                    "x": 728,
                    "y": 624
                  }
                ],
                "shaped": true
              },
              "link-25s9nu": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 592
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "corners": [
                  {
                    "x": 728,
                    "y": 592
                  },
                  {
                    "x": 728,
                    "y": 624
                  }
                ],
                "shaped": true
              },
              "link-dt4dfc": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 704
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "corners": [
                  {
                    "x": 728,
                    "y": 704
                  },
                  {
                    "x": 728,
                    "y": 624
                  }
                ],
                "shaped": true
              },
              "link-hzedh3": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 808
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "corners": [
                  {
                    "x": 728.2923710629319,
                    "y": 808
                  },
                  {
                    "x": 728.2923710629319,
                    "y": 624
                  }
                ],
                "shaped": true
              },
              "link-4zlsuv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 832
                },
                "to": {
                  "side": "e",
                  "at": 832
                },
                "corners": [
                  {
                    "x": 1488,
                    "y": 832
                  }
                ],
                "shaped": true
              },
              "link-3fhs7u": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 560
                },
                "to": {
                  "side": "w",
                  "at": 560
                },
                "shaped": true
              },
              "link-5466am": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 832
                },
                "to": {
                  "side": "e",
                  "at": 1016
                },
                "corners": [
                  {
                    "x": 1152,
                    "y": 832
                  },
                  {
                    "x": 1152,
                    "y": 1016
                  }
                ],
                "shaped": true
              },
              "link-y40u0t": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 1032
                },
                "to": {
                  "side": "e",
                  "at": 1040
                },
                "corners": [
                  {
                    "x": 40,
                    "y": 1032
                  },
                  {
                    "x": 64,
                    "y": 1040
                  }
                ],
                "shaped": true
              },
              "link-4qbsoo": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 1040
                },
                "to": {
                  "side": "w",
                  "at": 168
                },
                "corners": [
                  {
                    "x": -128,
                    "y": 1040
                  },
                  {
                    "x": -120,
                    "y": 168
                  }
                ],
                "shaped": true
              },
              "link-utq1hg": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 632
                },
                "to": {
                  "side": "w",
                  "at": 632
                },
                "shaped": true
              },
              "link-rusba5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 624
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "shaped": true
              },
              "link-ii5vyl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 216
                },
                "to": {
                  "side": "w",
                  "at": 424
                },
                "corners": [
                  {
                    "x": 760,
                    "y": 216
                  },
                  {
                    "x": 760,
                    "y": 424
                  }
                ],
                "shaped": true
              },
              "link-wkx41a": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 360
                },
                "to": {
                  "side": "w",
                  "at": 424
                },
                "corners": [
                  {
                    "x": 760,
                    "y": 360
                  },
                  {
                    "x": 760,
                    "y": 424
                  }
                ],
                "shaped": true
              },
              "link-pcdd3o": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 487
                },
                "to": {
                  "side": "w",
                  "at": 424
                },
                "corners": [
                  {
                    "x": 760,
                    "y": 487
                  },
                  {
                    "x": 760,
                    "y": 424
                  }
                ],
                "shaped": true
              },
              "link-i2yvoe": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 598
                },
                "to": {
                  "side": "w",
                  "at": 424
                },
                "corners": [
                  {
                    "x": 697,
                    "y": 598
                  },
                  {
                    "x": 697,
                    "y": 424
                  },
                  {
                    "x": 760,
                    "y": 424
                  },
                  {
                    "x": 760,
                    "y": 424
                  }
                ],
                "shaped": true
              },
              "link-7xbrq2": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 616
                },
                "to": {
                  "side": "w",
                  "at": 422
                },
                "corners": [
                  {
                    "x": 760,
                    "y": 616
                  },
                  {
                    "x": 760,
                    "y": 422
                  }
                ],
                "shaped": true
              },
              "link-fkojk6": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 728
                },
                "to": {
                  "side": "w",
                  "at": 424
                },
                "corners": [
                  {
                    "x": 760,
                    "y": 728
                  },
                  {
                    "x": 760,
                    "y": 424
                  }
                ],
                "shaped": true
              },
              "link-fgjnij": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 840
                },
                "to": {
                  "side": "w",
                  "at": 424
                },
                "corners": [
                  {
                    "x": 760,
                    "y": 840
                  },
                  {
                    "x": 760,
                    "y": 424
                  }
                ],
                "shaped": true
              },
              "link-g5l4ql": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 424
                },
                "to": {
                  "side": "w",
                  "at": 424
                },
                "shaped": true
              },
              "link-e1eyty": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 424
                },
                "to": {
                  "side": "w",
                  "at": 424
                },
                "shaped": true
              },
              "link-5z7ldd": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 424
                },
                "to": {
                  "side": "w",
                  "at": 416
                },
                "corners": [
                  {
                    "x": 1080,
                    "y": 416
                  }
                ],
                "shaped": true
              },
              "link-q37cfa": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 126
                },
                "to": {
                  "side": "e",
                  "at": 126
                },
                "shaped": true
              },
              "link-9k37w4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 128
                },
                "to": {
                  "side": "w",
                  "at": 456
                },
                "corners": [
                  {
                    "x": 808,
                    "y": 128
                  },
                  {
                    "x": 808,
                    "y": 456
                  }
                ],
                "shaped": true
              },
              "link-191w8y": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 128
                },
                "to": {
                  "side": "w",
                  "at": 648
                },
                "corners": [
                  {
                    "x": 808,
                    "y": 128
                  },
                  {
                    "x": 808,
                    "y": 648
                  }
                ],
                "shaped": true
              },
              "link-5zleuf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "s",
                  "at": 1336
                },
                "to": {
                  "side": "n",
                  "at": 1336
                },
                "shaped": true
              },
              "link-qmyca4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 624
                },
                "to": {
                  "side": "w",
                  "at": 544
                },
                "corners": [
                  {
                    "x": 1452,
                    "y": 624
                  },
                  {
                    "x": 1452,
                    "y": 544
                  }
                ],
                "shaped": true
              },
              "link-yhx91v": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 624
                },
                "to": {
                  "side": "w",
                  "at": 464
                },
                "corners": [
                  {
                    "x": 1456,
                    "y": 624
                  },
                  {
                    "x": 1456,
                    "y": 464
                  }
                ],
                "shaped": true
              },
              "link-yt18lg": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "s",
                  "at": 2608
                },
                "to": {
                  "side": "e",
                  "at": 832
                },
                "corners": [
                  {
                    "x": 2608,
                    "y": 832
                  }
                ],
                "shaped": true
              },
              "link-zmoyc1": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 540
                },
                "to": {
                  "side": "w",
                  "at": 540
                },
                "corners": [
                  {
                    "x": 2696,
                    "y": 540
                  }
                ],
                "shaped": true
              },
              "link-4aqi45": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 560
                },
                "to": {
                  "side": "e",
                  "at": 560
                },
                "corners": [
                  {
                    "x": 1936,
                    "y": 560
                  },
                  {
                    "x": 2696,
                    "y": 560
                  }
                ],
                "shaped": true
              },
              "link-6fyula": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 424
                },
                "to": {
                  "side": "s",
                  "at": 1832
                },
                "corners": [
                  {
                    "x": 1805,
                    "y": 424
                  },
                  {
                    "x": 1805,
                    "y": 555
                  },
                  {
                    "x": 1832,
                    "y": 555
                  }
                ],
                "shaped": true
              },
              "link-bgio3b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 424
                },
                "to": {
                  "side": "w",
                  "at": 528
                },
                "corners": [
                  {
                    "x": 1106.2555880539435,
                    "y": 424
                  },
                  {
                    "x": 1106.2555880539435,
                    "y": 528
                  }
                ],
                "shaped": true
              },
              "link-cp7dcd": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 222.33333333333334
                },
                "to": {
                  "side": "w",
                  "at": 864
                },
                "corners": [
                  {
                    "x": 693,
                    "y": 222.33333333333334
                  },
                  {
                    "x": 693,
                    "y": 864
                  }
                ],
                "shaped": true
              },
              "link-g8kf0i": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 222.33333333333334
                },
                "to": {
                  "side": "w",
                  "at": 864
                },
                "corners": [
                  {
                    "x": 1584,
                    "y": 222.33333333333334
                  },
                  {
                    "x": 1584,
                    "y": 864
                  }
                ],
                "shaped": true
              },
              "link-vcnsuw": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "n",
                  "at": 1888
                },
                "to": {
                  "side": "s",
                  "at": 2640
                },
                "corners": [
                  {
                    "x": 2640,
                    "y": 856
                  }
                ],
                "shaped": true
              },
              "link-vgz65q": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "n",
                  "at": 1888
                },
                "to": {
                  "side": "s",
                  "at": 1888
                },
                "corners": [
                  {
                    "x": 1888,
                    "y": 1048
                  },
                  {
                    "x": 1888,
                    "y": 1048
                  }
                ],
                "shaped": true
              },
              "link-8pry5d": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1264
                },
                "to": {
                  "side": "s",
                  "at": 2056
                },
                "corners": [
                  {
                    "x": 2056,
                    "y": 1264
                  }
                ],
                "shaped": true
              },
              "link-dst339": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "n",
                  "at": 2056
                },
                "to": {
                  "side": "s",
                  "at": 2640
                },
                "corners": [
                  {
                    "x": 2056,
                    "y": 816
                  },
                  {
                    "x": 2640,
                    "y": 816
                  }
                ],
                "shaped": true
              },
              "link-1x6ekl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "n",
                  "at": 1904
                },
                "to": {
                  "side": "w",
                  "at": 592
                },
                "corners": [
                  {
                    "x": 1904,
                    "y": 592
                  }
                ],
                "shaped": true
              },
              "link-garqou": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "n",
                  "at": 2056
                },
                "to": {
                  "side": "w",
                  "at": 672
                },
                "corners": [
                  {
                    "x": 2056,
                    "y": 672
                  }
                ],
                "shaped": true
              },
              "link-st7jo1": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 848
                },
                "to": {
                  "side": "e",
                  "at": 944
                },
                "corners": [
                  {
                    "x": 1544,
                    "y": 848
                  },
                  {
                    "x": 1544,
                    "y": 944
                  }
                ],
                "shaped": true
              },
              "link-xm5g3l": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 992
                },
                "to": {
                  "side": "e",
                  "at": 1000
                },
                "corners": [
                  {
                    "x": 1152,
                    "y": 992
                  },
                  {
                    "x": 1152,
                    "y": 1000
                  }
                ],
                "shaped": true
              },
              "link-0wvebr": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "w",
                  "at": 860
                },
                "to": {
                  "side": "e",
                  "at": 999.5
                },
                "corners": [
                  {
                    "x": 1040,
                    "y": 860
                  },
                  {
                    "x": 1040,
                    "y": 999.5
                  }
                ],
                "shaped": true
              },
              "link-clrlx0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "s",
                  "at": 2560
                },
                "to": {
                  "side": "e",
                  "at": 944
                },
                "corners": [
                  {
                    "x": 2560,
                    "y": 765
                  },
                  {
                    "x": 1545,
                    "y": 765
                  },
                  {
                    "x": 1545,
                    "y": 944
                  }
                ],
                "shaped": true
              }
            },
            "strokes": {
              "link-wz9hii": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-pldkb6": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-hzedh3": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-ogatut": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-25s9nu": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-dt4dfc": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-3fhs7u": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-utq1hg": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-rusba5": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-ii5vyl": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-wkx41a": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-pcdd3o": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-i2yvoe": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7xbrq2": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-fkojk6": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-fgjnij": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-5z7ldd": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-q37cfa": {
                "color": "#202124",
                "dash": "7 4"
              },
              "link-9k37w4": {
                "color": "#202124",
                "dash": "7 4"
              },
              "link-191w8y": {
                "color": "#202124",
                "dash": "7 4"
              },
              "link-5zleuf": {
                "color": "#202124",
                "dash": "7 4"
              },
              "link-qmyca4": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-yhx91v": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-zmoyc1": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-bgio3b": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-g8kf0i": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-vcnsuw": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-vgz65q": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-8pry5d": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-dst339": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-garqou": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-1x6ekl": {
                "color": "#00b0f0",
                "dash": ""
              }
            },
            "links": [
              {
                "id": "link-led4ic",
                "from": "mark-ajgwrf",
                "to": "mark-b2sqfg",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-m43nmz",
                "from": "mark-b2sqfg",
                "to": "mark-93q5aj",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-wz9hii",
                "from": "mark-93q5aj",
                "to": "mark-eff99p",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-4zlsuv",
                "from": "mark-ghhvm8",
                "to": "mark-8e06um",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-y40u0t",
                "from": "mark-ooin0u",
                "to": "mark-dj0671",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-4qbsoo",
                "from": "mark-dj0671",
                "to": "mark-ajgwrf",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-utq1hg",
                "from": "mark-eff99p",
                "to": "mark-3osgc6",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ii5vyl",
                "from": "mark-vi3fai",
                "to": "mark-esvc12",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5z7ldd",
                "from": "mark-esvc12",
                "to": "mark-ghhvm8",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-q37cfa",
                "from": "mark-ghhvm8",
                "to": "mark-qmanzd",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9k37w4",
                "from": "mark-qmanzd",
                "to": "mark-esvc12",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-191w8y",
                "from": "mark-qmanzd",
                "to": "mark-eff99p",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5zleuf",
                "from": "mark-qmanzd",
                "to": "mark-3osgc6",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-qmyca4",
                "from": "mark-3osgc6",
                "to": "mark-r8rnvt",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-yhx91v",
                "from": "mark-3osgc6",
                "to": "mark-ghhvm8",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-yt18lg",
                "from": "mark-r8rnvt",
                "to": "mark-8e06um",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-zmoyc1",
                "from": "mark-r8rnvt",
                "to": "mark-ghhvm8",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-4aqi45",
                "from": "mark-ghhvm8",
                "to": "mark-r8rnvt",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-bgio3b",
                "from": "mark-esvc12",
                "to": "mark-r8rnvt",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-g8kf0i",
                "from": "mark-m45eik",
                "to": "mark-ors36j",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vcnsuw",
                "from": "mark-ors36j",
                "to": "mark-r8rnvt",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vgz65q",
                "from": "mark-c43gvb",
                "to": "mark-ors36j",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-8pry5d",
                "from": "mark-uic9ra",
                "to": "mark-crow3q",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-dst339",
                "from": "mark-crow3q",
                "to": "mark-r8rnvt",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-1x6ekl",
                "from": "mark-4xwdaw",
                "to": "mark-ghhvm8",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-garqou",
                "from": "mark-crow3q",
                "to": "mark-ghhvm8",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-st7jo1",
                "from": "mark-ghhvm8",
                "to": "mark-2z9x7i",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-xm5g3l",
                "from": "mark-2z9x7i",
                "to": "mark-bbbfvc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-0wvebr",
                "from": "mark-8e06um",
                "to": "mark-bbbfvc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-clrlx0",
                "from": "mark-r8rnvt",
                "to": "mark-2z9x7i",
                "kind": "material",
                "label": ""
              }
            ],
            "stack": {
              "back": [
                "mark-brpgia",
                "mark-j5s3s9",
                "mark-rjpmap",
                "mark-eff99p"
              ],
              "front": [
                "mark-vg237z"
              ]
            },
            "icons": {},
            "poses": {},
            "fixed": {
              "mark-j5s3s9": true,
              "mark-rjpmap": true
            },
            "canvas": {
              "x": -192,
              "y": 0,
              "width": 3832,
              "height": 1432
            }
          },
          "versions": []
        },
        {
          "id": "mifa-eisenach-ga",
          "document": {
            "project": {
              "name": "Eisenach GA",
              "plant": "Eisenach",
              "shop": "General Assembly",
              "scenario": "Current",
              "rate": "20",
              "shifts": "2",
              "perDay": "",
              "diversity": "",
              "updated": ""
            },
            "flows": [],
            "positions": {},
            "glyphs": {},
            "marks": [
              {
                "id": "mark-bs1d9e",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 232,
                "y": -56,
                "width": 1200,
                "height": 352,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-hslevg",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 232,
                "y": 400,
                "width": 1200,
                "height": 1736,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-b0lufy",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 152,
                "y": 104,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-f2cmlu",
                "name": "DOCK 1W1 (101-105)\n",
                "symbol": "rectangle",
                "x": 119,
                "y": 71,
                "width": 104,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-o79t8s",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 68,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-fwnuc7",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 94,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-5zwdwj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 352,
                "y": 72,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ntdsm4",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 379,
                "y": 101,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-7cyq63",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 376,
                "y": 72,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-t49guy",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 349,
                "y": 99,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-x8h2hs",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 240,
                "y": 86,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-jathmt",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 288,
                "y": 86,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-qdyb84",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 253,
                "y": 112,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-2czel0",
                "name": "E100",
                "symbol": "rectangle",
                "x": 808,
                "y": -40,
                "width": 85,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-8axv3g",
                "name": "E70",
                "symbol": "rectangle",
                "x": 820,
                "y": 416,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-d3wjty",
                "name": "E50",
                "symbol": "rectangle",
                "x": 821,
                "y": 1120,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-7ip4bz",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 152,
                "y": 520,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-lsl870",
                "name": "DOCK 7N1\n",
                "symbol": "rectangle",
                "x": 172,
                "y": 487,
                "width": 53,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-51cbyw",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 484,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-gwyicc",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 510,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-s1pziw",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 352,
                "y": 488,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-4n4527",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 379,
                "y": 517,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-el2cv8",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 376,
                "y": 488,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ah5pr5",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 349,
                "y": 515,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-gadhui",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 240,
                "y": 502,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-woo2nu",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 288,
                "y": 502,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-t26hq0",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 253,
                "y": 528,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-8mhe9c",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 152,
                "y": 665,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-dhdai3",
                "name": "DOCK 7W1\n",
                "symbol": "rectangle",
                "x": 172,
                "y": 632,
                "width": 55,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-1sh5v4",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 629,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-sztnta",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 655,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-cc3wqj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 352,
                "y": 633,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-3ar1kv",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 379,
                "y": 662,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-n6u413",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 376,
                "y": 633,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-jee2we",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 349,
                "y": 660,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-9i6ymw",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 240,
                "y": 647,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-1ub6mt",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 288,
                "y": 647,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-gkkxor",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 253,
                "y": 673,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-rw16kl",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 152,
                "y": 1224,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-dag5nm",
                "name": "DOCK 5S1\n",
                "symbol": "rectangle",
                "x": 174,
                "y": 1191,
                "width": 50,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-u6ec4u",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 1188,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-xrbq41",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 1214,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-n8w25i",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 352,
                "y": 1192,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-urz0bw",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 379,
                "y": 1221,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-i93vzt",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 376,
                "y": 1192,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-rvgmee",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 349,
                "y": 1219,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-url1tw",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 240,
                "y": 1206,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-5m71xc",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 288,
                "y": 1206,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-efwvy4",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 253,
                "y": 1232,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-yqfa6d",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 152,
                "y": 1369,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-ozeaxe",
                "name": "DOCK 5O1\n",
                "symbol": "rectangle",
                "x": 173,
                "y": 1336,
                "width": 53,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-rjyrg9",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 1333,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-c1vubw",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 347,
                "y": 1359,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-3cb1x3",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 352,
                "y": 1337,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ylbuqi",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 379,
                "y": 1366,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ke15mg",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 376,
                "y": 1337,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-l6yt4u",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 349,
                "y": 1364,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-m3z07x",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 240,
                "y": 1351,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-kz3ssw",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 288,
                "y": 1351,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-ldm1v6",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 253,
                "y": 1377,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-7pgtem",
                "name": "Step 1",
                "symbol": "rectangle",
                "x": 276,
                "y": -144,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-ti0jxs",
                "name": "Step 2",
                "symbol": "rectangle",
                "x": 473,
                "y": -144,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-jnkdua",
                "name": "Step 3",
                "symbol": "rectangle",
                "x": 711,
                "y": -144,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-utepfw",
                "name": "Step 4",
                "symbol": "rectangle",
                "x": 901,
                "y": -144,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-cjd32k",
                "name": "Step 5",
                "symbol": "rectangle",
                "x": 1104,
                "y": -144,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-6xt900",
                "name": "Step 6",
                "symbol": "rectangle",
                "x": 1246,
                "y": -144,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-dss6b2",
                "name": "Line",
                "symbol": "rectangle",
                "x": 1453,
                "y": -144,
                "width": 73,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-ydy323",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 150,
                "y": 746,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-qh1cpi",
                "name": "DOCK 7NX\n",
                "symbol": "rectangle",
                "x": 171,
                "y": 713,
                "width": 53,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-41pv8u",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 345,
                "y": 710,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-ibolc8",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 345,
                "y": 736,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-6mvtyk",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 350,
                "y": 714,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-zhb9jh",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 377,
                "y": 743,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-w245kx",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 374,
                "y": 714,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-on9ho1",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 347,
                "y": 741,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ej8kt1",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 238,
                "y": 728,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-9f9l1b",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 286,
                "y": 728,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-h8bqtq",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 251,
                "y": 754,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-jr6acp",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 233,
                "y": 2336,
                "width": 1200,
                "height": 352,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-z89m4r",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 153,
                "y": 2496,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-dds3ej",
                "name": "Dock 4W1\n",
                "symbol": "rectangle",
                "x": 149,
                "y": 2463,
                "width": 50,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-aimzxl",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 348,
                "y": 2460,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-jtxjlx",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 348,
                "y": 2486,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-ypff1y",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 353,
                "y": 2464,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-d3tim2",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 380,
                "y": 2493,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-0leupt",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 377,
                "y": 2464,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-wixavz",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 350,
                "y": 2491,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-zggzqj",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 241,
                "y": 2478,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-jgbhfz",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 289,
                "y": 2478,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-ygmlnm",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 254,
                "y": 2504,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-fzk7qj",
                "name": "E42",
                "symbol": "rectangle",
                "x": 756,
                "y": 2352,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-q3ebrq",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 232,
                "y": 2696,
                "width": 432,
                "height": 352,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-2e4omy",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 153,
                "y": 2856,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-gy55pt",
                "name": "Dock PHL\n",
                "symbol": "rectangle",
                "x": 151,
                "y": 2823,
                "width": 47,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-piy017",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 348,
                "y": 2820,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-f5txps",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 348,
                "y": 2846,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-wf9i73",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 353,
                "y": 2824,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-pnloql",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 380,
                "y": 2853,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-4c6g05",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 377,
                "y": 2824,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-blsl4m",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 350,
                "y": 2851,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ry2o4m",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 241,
                "y": 2838,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-u2bpa9",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 289,
                "y": 2838,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-x64du5",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 254,
                "y": 2864,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-7f7ye5",
                "name": "E54",
                "symbol": "rectangle",
                "x": 349,
                "y": 2712,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-qmabya",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": 232,
                "y": 3064,
                "width": 432,
                "height": 352,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-40n5i5",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": 153,
                "y": 3224,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-ctdb6n",
                "name": "Dock 3E1\n",
                "symbol": "rectangle",
                "x": 152,
                "y": 3191,
                "width": 46,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-meum4g",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 348,
                "y": 3188,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-2x4zs8",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 348,
                "y": 3214,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-3rn9y9",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 353,
                "y": 3192,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-iiv7md",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 380,
                "y": 3221,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-1k230a",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 377,
                "y": 3192,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-8sf9z7",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 350,
                "y": 3219,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-v64m5m",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": 241,
                "y": 3206,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-vmlbdk",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 289,
                "y": 3206,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-gogdn9",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": 254,
                "y": 3232,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-emhyii",
                "name": "E30",
                "symbol": "rectangle",
                "x": 350,
                "y": 3080,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-zdlyhd",
                "name": "",
                "symbol": "rectangle",
                "x": 232,
                "y": 1112,
                "width": 1200,
                "height": 2,
                "shape": "line",
                "fill": "none",
                "weight": 2
              },
              {
                "id": "mark-nyn77s",
                "name": "",
                "symbol": "rectangle",
                "x": 456,
                "y": -32,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-dumej3",
                "name": "E10/E12/WG0\nSB HBR\n",
                "symbol": "rectangle",
                "x": 499,
                "y": -26,
                "width": 68,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-a9pfgv",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 464,
                "y": 16,
                "width": 40,
                "height": 88,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-qq0ya6",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 504,
                "y": 16,
                "width": 40,
                "height": 88,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-nez48g",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 552,
                "y": 16,
                "width": 40,
                "height": 88,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-7mnp8o",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 464,
                "y": 24,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-w8k65j",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 464,
                "y": 56,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-2mxe3t",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 488,
                "y": 24,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ii4981",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 488,
                "y": 88,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-p9w0uu",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 464,
                "y": 88,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-w4gm1t",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 488,
                "y": 24,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-x4yv16",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 512,
                "y": 24,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-t37nsd",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 512,
                "y": 56,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-2lqx3l",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 528,
                "y": 88,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-0ln7rj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 512,
                "y": 88,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-l74wjr",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 528,
                "y": 24,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-90pr7x",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 528,
                "y": 56,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-wfm5mk",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 560,
                "y": 24,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-iwfh4p",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 560,
                "y": 56,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-75h0f5",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 576,
                "y": 88,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ayjxvh",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 560,
                "y": 88,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-flivn0",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 576,
                "y": 24,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-sflcrj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 576,
                "y": 56,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-tnaar7",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 488,
                "y": 56,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-a0dkqu",
                "name": "",
                "symbol": "rectangle",
                "x": 456,
                "y": 131,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-j0uk1k",
                "name": "WG1\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 486,
                "y": 137,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-rnawtr",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 485,
                "y": 177,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-0lazb0",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 485,
                "y": 225,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-7q73pi",
                "name": "",
                "symbol": "rectangle",
                "x": 464,
                "y": 432,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-nf2p5p",
                "name": "WG7\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 494,
                "y": 438,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-d8f3fg",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 493,
                "y": 478,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-wl81kg",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 493,
                "y": 526,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-fh4dru",
                "name": "",
                "symbol": "rectangle",
                "x": 458,
                "y": 1138,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-crewpd",
                "name": "E50 / WG5\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 490,
                "y": 1144,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-v50ae1",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 487,
                "y": 1184,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-6lvu3k",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 487,
                "y": 1232,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-jpxwmi",
                "name": "",
                "symbol": "rectangle",
                "x": 456,
                "y": 1296,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-9h2cxm",
                "name": "HRL\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 486,
                "y": 1302,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-skthpl",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 485,
                "y": 1342,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-gj7e9t",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 485,
                "y": 1390,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-75pud2",
                "name": "",
                "symbol": "rectangle",
                "x": 434,
                "y": 3146,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-m369su",
                "name": "WPL\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 465,
                "y": 3152,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-5scc8h",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 463,
                "y": 3192,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-dfqgdv",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 463,
                "y": 3240,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-4qp68x",
                "name": "",
                "symbol": "rectangle",
                "x": 424,
                "y": 2776,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-2xt4wq",
                "name": "E54\nLV HBR\n",
                "symbol": "rectangle",
                "x": 490,
                "y": 2782,
                "width": 36,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-4i2uds",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 453,
                "y": 2822,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-bjv3zc",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 453,
                "y": 2870,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-v4aer1",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 456,
                "y": 2824,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-9vza51",
                "name": "",
                "symbol": "rectangle",
                "x": 646,
                "y": 1168,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-zv6d0x",
                "name": "WE6\nLV Ground Store (Level 6)\n",
                "symbol": "rectangle",
                "x": 656,
                "y": 1174,
                "width": 123,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-r2ukn5",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 675,
                "y": 1214,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-us2u1h",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 675,
                "y": 1262,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-zs6679",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 678,
                "y": 1216,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-7kncot",
                "name": "",
                "symbol": "rectangle",
                "x": 750,
                "y": 8,
                "width": 184,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-uzo7er",
                "name": "Supermarket\nSG1/SG0\n HBR, Flow Racks, Pallets\n\n",
                "symbol": "rectangle",
                "x": 772,
                "y": 5,
                "width": 151,
                "height": 88,
                "shape": "text"
              },
              {
                "id": "mark-w8lrxr",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 791,
                "y": 64,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-19b0nf",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 764,
                "y": 64,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-vxsd93",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 845,
                "y": 64,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-yra8tj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 818,
                "y": 64,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-78n2y1",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 900,
                "y": 64,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-5svvyv",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 873,
                "y": 64,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-edi5w9",
                "name": "",
                "symbol": "rectangle",
                "x": 872,
                "y": 1171,
                "width": 184,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-m7txjy",
                "name": "Supermarket\nSG6\n Ground Store\n\n",
                "symbol": "rectangle",
                "x": 929,
                "y": 1168,
                "width": 87,
                "height": 88,
                "shape": "text"
              },
              {
                "id": "mark-9a9pjs",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 913,
                "y": 1227,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-jrkef5",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 886,
                "y": 1227,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-i7zr9j",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 967,
                "y": 1227,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-fye345",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 940,
                "y": 1227,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-a4df0n",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1022,
                "y": 1227,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-enems5",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 995,
                "y": 1227,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-4w4zv7",
                "name": "112\nSEQ \nMiddle Console\n",
                "symbol": "rectangle",
                "x": 1108,
                "y": 12,
                "width": 76,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-83mxzl",
                "name": "",
                "symbol": "rectangle",
                "x": 1088,
                "y": 8,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-4bpmox",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1112,
                "y": 64,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ihfgfs",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1144,
                "y": 65.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-usdodf",
                "name": "",
                "symbol": "rectangle",
                "x": 1084,
                "y": 108,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-t6knik",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1133,
                "y": 165.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-53x9cw",
                "name": "111\nSEQ \nVizor\n",
                "symbol": "rectangle",
                "x": 1130,
                "y": 112,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-1m1clu",
                "name": "",
                "symbol": "rectangle",
                "x": 1088,
                "y": 432,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-dhuyng",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1112,
                "y": 488,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-q0v4u4",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1144,
                "y": 489.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-mns587",
                "name": "RKV\nSEQ \nCooling Module\n",
                "symbol": "rectangle",
                "x": 1112,
                "y": 436,
                "width": 79,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-xz21nc",
                "name": "",
                "symbol": "rectangle",
                "x": 1084,
                "y": 532,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-1f56wn",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1108,
                "y": 588,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-xbxj4e",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1140,
                "y": 589.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-n9u85x",
                "name": "RBB\nSEQ \nPOM\n",
                "symbol": "rectangle",
                "x": 1130,
                "y": 536,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-e8ob1x",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 632,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-j02283",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1122,
                "y": 686,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-yg8kok",
                "name": "RDR\nSEQ\nDoor\n",
                "symbol": "rectangle",
                "x": 1126,
                "y": 637,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-y4io9v",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 732,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-yvdkqc",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1129,
                "y": 789.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-g8kyd4",
                "name": "RMH\nSEQ\nML Rear Axle\n",
                "symbol": "rectangle",
                "x": 1110,
                "y": 737,
                "width": 64,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-udcx7g",
                "name": "",
                "symbol": "rectangle",
                "x": 1082,
                "y": 823,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-w304x2",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1131,
                "y": 880.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-88snfu",
                "name": "RTV\nSEQ\nDoor Panels\n",
                "symbol": "rectangle",
                "x": 1118,
                "y": 828,
                "width": 59,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-oxu5wo",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 920,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-3ie2qt",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1104,
                "y": 976,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-3a708c",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1136,
                "y": 977.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-z1ms9s",
                "name": "KBB\nKIT\nPOM\n",
                "symbol": "rectangle",
                "x": 1132,
                "y": 925,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-efy1ah",
                "name": "",
                "symbol": "rectangle",
                "x": 1239,
                "y": 1020,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-pepp95",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1264,
                "y": 1084,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-dsejrr",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1296,
                "y": 1085.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-vnqmeu",
                "name": "KDR\nKIT\nDoor\n",
                "symbol": "rectangle",
                "x": 1293,
                "y": 1034,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-a1ftbz",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 1168,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-wdgacx",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1122,
                "y": 1222,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-nb2axm",
                "name": "BCP\nSEQ\nCockpit\n",
                "symbol": "rectangle",
                "x": 1121,
                "y": 1174,
                "width": 37,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-2lnlma",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 1272,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-rp3ezm",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1122,
                "y": 1326,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-sqsbug",
                "name": "RSW\nSEQ\nHeadlights\n",
                "symbol": "rectangle",
                "x": 1116,
                "y": 1279,
                "width": 53,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-41dhia",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 1368,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-1gm1uj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1104,
                "y": 1432,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-zf7tv3",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1136,
                "y": 1433.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-84q4dx",
                "name": "RZB\nSEQ\nBeipack\n",
                "symbol": "rectangle",
                "x": 1129,
                "y": 1383,
                "width": 38,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-rbbmpy",
                "name": "",
                "symbol": "rectangle",
                "x": 1079,
                "y": 1464,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-fpik95",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1103,
                "y": 1528,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-tp81d7",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1135,
                "y": 1529.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-hi1mp8",
                "name": "RM1\nSEQ\nEDU\n",
                "symbol": "rectangle",
                "x": 1136,
                "y": 1480,
                "width": 23,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-hafcui",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 1560,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-dbnsl5",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1129,
                "y": 1617.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-17njbt",
                "name": "REM\nSEQ\nTrim\n",
                "symbol": "rectangle",
                "x": 1135,
                "y": 1566,
                "width": 23,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-zefsmp",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 1656,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-dayfdm",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1129,
                "y": 1713.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-47e0g6",
                "name": "RIT\nSEQ\nCarpet & ISO\n",
                "symbol": "rectangle",
                "x": 1108,
                "y": 1665,
                "width": 65,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-dkk8y7",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 1752,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-rjifeo",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1129,
                "y": 1809.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-e90suz",
                "name": "104\nSEQ\nRadaussterller\n",
                "symbol": "rectangle",
                "x": 1108,
                "y": 1762,
                "width": 69,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-3rdq27",
                "name": "",
                "symbol": "rectangle",
                "x": 1078,
                "y": 1846,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-81e9e7",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1127,
                "y": 1903.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-q59acv",
                "name": "103\nSEQ\nDoor claddings\n",
                "symbol": "rectangle",
                "x": 1108,
                "y": 1856,
                "width": 74,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-x04xoa",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 1944,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-wh3c53",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1129,
                "y": 2001.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-6oap6z",
                "name": "RIS\nSEQ\nISO Sttirnwand\n",
                "symbol": "rectangle",
                "x": 1099,
                "y": 1955,
                "width": 72,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-a45qkn",
                "name": "",
                "symbol": "rectangle",
                "x": 1240,
                "y": 1168,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-sitykl",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1265,
                "y": 1232,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-uboxja",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1297,
                "y": 1233.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-5t1006",
                "name": "KCP\nKIT\nCockpit\n",
                "symbol": "rectangle",
                "x": 1290,
                "y": 1183,
                "width": 37,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-oy58s9",
                "name": "Production line in sequences",
                "symbol": "rectangle",
                "x": 1440,
                "y": 408,
                "width": 48,
                "height": 1728,
                "artwork": "process-production-line-in-sequences"
              },
              {
                "id": "mark-uzflsj",
                "name": "",
                "symbol": "rectangle",
                "x": 896,
                "y": 296,
                "width": 128,
                "height": 120,
                "shape": "rectangle"
              }
            ],
            "sizes": {},
            "bends": {
              "link-4g1sss": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": -24
                },
                "corners": [
                  {
                    "x": 423,
                    "y": 112
                  },
                  {
                    "x": 423,
                    "y": -24
                  }
                ],
                "shaped": true
              },
              "link-wnc0f0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80.5
                },
                "to": {
                  "side": "w",
                  "at": 203
                },
                "corners": [
                  {
                    "x": 437.135065507987,
                    "y": 80.5
                  },
                  {
                    "x": 437.135065507987,
                    "y": 203
                  }
                ],
                "shaped": true
              },
              "link-37b1wf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 110.5
                },
                "to": {
                  "side": "w",
                  "at": 203
                },
                "corners": [
                  {
                    "x": 425.17462546276727,
                    "y": 110.5
                  },
                  {
                    "x": 425.17462546276727,
                    "y": 203
                  }
                ],
                "shaped": true
              },
              "link-yahvvt": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": 1200
                },
                "corners": [
                  {
                    "x": 423,
                    "y": 112
                  },
                  {
                    "x": 423,
                    "y": 1200
                  }
                ],
                "shaped": true
              },
              "link-5asz6z": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": 1344
                },
                "corners": [
                  {
                    "x": 423,
                    "y": 112
                  },
                  {
                    "x": 423,
                    "y": 1344
                  }
                ],
                "shaped": true
              },
              "link-9iebh7": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": 176
                },
                "corners": [
                  {
                    "x": 423,
                    "y": 112
                  },
                  {
                    "x": 423,
                    "y": 176
                  }
                ],
                "shaped": true
              },
              "link-6ktwsp": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 464
                },
                "corners": [
                  {
                    "x": 442.5716291649051,
                    "y": 80
                  },
                  {
                    "x": 442.5716291649051,
                    "y": 464
                  }
                ],
                "shaped": true
              },
              "link-9sb6zn": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 216
                },
                "corners": [
                  {
                    "x": 442.5716291649051,
                    "y": 80
                  },
                  {
                    "x": 442.5716291649051,
                    "y": 216
                  }
                ],
                "shaped": true
              },
              "link-xq0178": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 1152
                },
                "corners": [
                  {
                    "x": 443.6589418962887,
                    "y": 80
                  },
                  {
                    "x": 443.6589418962887,
                    "y": 1152
                  }
                ],
                "shaped": true
              },
              "link-tegqo0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 1376
                },
                "corners": [
                  {
                    "x": 442.5716291649051,
                    "y": 80
                  },
                  {
                    "x": 442.5716291649051,
                    "y": 1376
                  }
                ],
                "shaped": true
              },
              "link-x79vps": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1210
                },
                "to": {
                  "side": "w",
                  "at": 1210
                },
                "shaped": true
              },
              "link-kgp9x4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": 48
                },
                "corners": [
                  {
                    "x": 730.7095029815639,
                    "y": 112
                  },
                  {
                    "x": 647,
                    "y": 48
                  }
                ],
                "shaped": true
              },
              "link-riudpm": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 40
                },
                "to": {
                  "side": "w",
                  "at": 40
                },
                "shaped": true
              },
              "link-hvnced": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1152
                },
                "to": {
                  "side": "w",
                  "at": 1192
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1152
                  },
                  {
                    "x": 624,
                    "y": 1152
                  },
                  {
                    "x": 782.8,
                    "y": 1152
                  },
                  {
                    "x": 782.8,
                    "y": 1192
                  }
                ],
                "shaped": true
              },
              "link-mxtdgs": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 182
                },
                "to": {
                  "side": "w",
                  "at": 31
                },
                "corners": [
                  {
                    "x": 686.4,
                    "y": 182
                  },
                  {
                    "x": 686.4,
                    "y": 31
                  }
                ],
                "shaped": true
              },
              "link-7p48cm": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 225
                },
                "to": {
                  "side": "w",
                  "at": 65
                },
                "corners": [
                  {
                    "x": 1008,
                    "y": 225
                  },
                  {
                    "x": 1008,
                    "y": 65
                  }
                ],
                "shaped": true
              },
              "link-7v9lvt": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 176
                },
                "corners": [
                  {
                    "x": 1004,
                    "y": 224
                  },
                  {
                    "x": 1004,
                    "y": 176
                  }
                ],
                "shaped": true
              },
              "link-obnbzi": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 480
                },
                "corners": [
                  {
                    "x": 1035.291065881146,
                    "y": 48
                  },
                  {
                    "x": 1035.291065881146,
                    "y": 480
                  }
                ],
                "shaped": true
              },
              "link-vkesx3": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 223
                },
                "to": {
                  "side": "w",
                  "at": 480
                },
                "corners": [
                  {
                    "x": 1006.3655542164739,
                    "y": 223
                  },
                  {
                    "x": 1006.3655542164739,
                    "y": 480
                  }
                ],
                "shaped": true
              },
              "link-zwgsvv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 480
                },
                "corners": [
                  {
                    "x": 616.6424111765712,
                    "y": 1368
                  },
                  {
                    "x": 616.6424111765712,
                    "y": 480
                  }
                ],
                "shaped": true
              },
              "link-gjuyjz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 568
                },
                "corners": [
                  {
                    "x": 1037.7435954889559,
                    "y": 48
                  },
                  {
                    "x": 1037.7435954889559,
                    "y": 568
                  }
                ],
                "shaped": true
              },
              "link-dty6om": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 203
                },
                "to": {
                  "side": "w",
                  "at": 576
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 203
                  },
                  {
                    "x": 624,
                    "y": 576
                  }
                ],
                "shaped": true
              },
              "link-cqvdbr": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 576
                },
                "corners": [
                  {
                    "x": 619.0949407843808,
                    "y": 1368
                  },
                  {
                    "x": 619.0949407843808,
                    "y": 576
                  }
                ],
                "shaped": true
              },
              "link-culm1b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 40
                },
                "to": {
                  "side": "w",
                  "at": 664
                },
                "corners": [
                  {
                    "x": 723.3894503956096,
                    "y": 40
                  },
                  {
                    "x": 723.3894503956096,
                    "y": 168.87491950847982
                  },
                  {
                    "x": 936,
                    "y": 168.87491950847982
                  },
                  {
                    "x": 936,
                    "y": 664
                  }
                ],
                "shaped": true
              },
              "link-k1h4w9": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 208
                },
                "to": {
                  "side": "w",
                  "at": 656
                },
                "corners": [
                  {
                    "x": 934.2449953879164,
                    "y": 208
                  },
                  {
                    "x": 934.2449953879164,
                    "y": 656
                  }
                ],
                "shaped": true
              },
              "link-0p89qv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 648
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 648
                  }
                ],
                "shaped": true
              },
              "link-wn9q09": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 200
                },
                "to": {
                  "side": "w",
                  "at": 776
                },
                "corners": [
                  {
                    "x": 1006.5946188183001,
                    "y": 200
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 776
                  }
                ],
                "shaped": true
              },
              "link-x1nxo3": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 200
                },
                "to": {
                  "side": "w",
                  "at": 840
                },
                "corners": [
                  {
                    "x": 1006.5946188183001,
                    "y": 200
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 840
                  }
                ],
                "shaped": true
              },
              "link-5h8bjq": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 944
                },
                "corners": [
                  {
                    "x": 1037.7435954889556,
                    "y": 48
                  },
                  {
                    "x": 1037.7435954889556,
                    "y": 944
                  }
                ],
                "shaped": true
              },
              "link-3izp5u": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 208
                },
                "to": {
                  "side": "w",
                  "at": 968
                },
                "corners": [
                  {
                    "x": 1006.5946188183001,
                    "y": 208
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 968
                  }
                ],
                "shaped": true
              },
              "link-d3huvj": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 960
                },
                "corners": [
                  {
                    "x": 614.1898815687615,
                    "y": 1368
                  },
                  {
                    "x": 614.1898815687615,
                    "y": 960
                  }
                ],
                "shaped": true
              },
              "link-340zuy": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1040
                },
                "corners": [
                  {
                    "x": 947,
                    "y": 48
                  },
                  {
                    "x": 947,
                    "y": 1040
                  }
                ],
                "shaped": true
              },
              "link-9lk44h": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 40
                },
                "to": {
                  "side": "w",
                  "at": 1056
                },
                "corners": [
                  {
                    "x": 723.3274491162895,
                    "y": 40
                  },
                  {
                    "x": 723.3274491162895,
                    "y": 1056
                  }
                ],
                "shaped": true
              },
              "link-od2b2b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1072
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1072
                  }
                ],
                "shaped": true
              },
              "link-q7sf8i": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 200
                },
                "to": {
                  "side": "w",
                  "at": 1072
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 200
                  },
                  {
                    "x": 624,
                    "y": 1072
                  }
                ],
                "shaped": true
              },
              "link-0h4vvf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1192
                },
                "corners": [
                  {
                    "x": 947,
                    "y": 48
                  },
                  {
                    "x": 947,
                    "y": 1192
                  }
                ],
                "shaped": true
              },
              "link-2ldy4o": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1216
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1216
                  }
                ],
                "shaped": true
              },
              "link-hj2s8p": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1184
                },
                "corners": [
                  {
                    "x": 947,
                    "y": 48
                  },
                  {
                    "x": 947,
                    "y": 1184
                  }
                ],
                "shaped": true
              },
              "link-05d6le": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 32
                },
                "to": {
                  "side": "w",
                  "at": 1208
                },
                "corners": [
                  {
                    "x": 639.9414424507626,
                    "y": 32
                  },
                  {
                    "x": 639.9414424507626,
                    "y": 1208
                  }
                ],
                "shaped": true
              },
              "link-9foyzf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1216
                },
                "to": {
                  "side": "w",
                  "at": 1224
                },
                "corners": [
                  {
                    "x": 626,
                    "y": 1216
                  },
                  {
                    "x": 626,
                    "y": 1224
                  }
                ],
                "shaped": true
              },
              "link-dgw28d": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1224
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1224
                  }
                ],
                "shaped": true
              },
              "link-en29cx": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 200
                },
                "to": {
                  "side": "w",
                  "at": 1320
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 200
                  },
                  {
                    "x": 624,
                    "y": 1320
                  }
                ],
                "shaped": true
              },
              "link-91yn8m": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1400
                },
                "corners": [
                  {
                    "x": 947,
                    "y": 48
                  },
                  {
                    "x": 947,
                    "y": 1400
                  }
                ],
                "shaped": true
              },
              "link-8tfp45": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1416
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1416
                  }
                ],
                "shaped": true
              },
              "link-cteamz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 208
                },
                "to": {
                  "side": "w",
                  "at": 1416
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 208
                  },
                  {
                    "x": 624,
                    "y": 1416
                  }
                ],
                "shaped": true
              },
              "link-9fdrm8": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1504
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1504
                  }
                ],
                "shaped": true
              },
              "link-9i89k2": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 208
                },
                "to": {
                  "side": "w",
                  "at": 1488
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 208
                  },
                  {
                    "x": 624,
                    "y": 1488
                  }
                ],
                "shaped": true
              },
              "link-mu0esj": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1520
                },
                "corners": [
                  {
                    "x": 958,
                    "y": 48
                  },
                  {
                    "x": 958,
                    "y": 1520
                  }
                ],
                "shaped": true
              },
              "link-9h2d26": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1584
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1584
                  }
                ],
                "shaped": true
              },
              "link-xwzexi": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 200
                },
                "to": {
                  "side": "w",
                  "at": 1600
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 200
                  },
                  {
                    "x": 624,
                    "y": 1600
                  }
                ],
                "shaped": true
              },
              "link-o0k5nm": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1704
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1704
                  }
                ],
                "shaped": true
              },
              "link-k3e0gg": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 200
                },
                "to": {
                  "side": "w",
                  "at": 1792
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 200
                  },
                  {
                    "x": 624,
                    "y": 1792
                  }
                ],
                "shaped": true
              },
              "link-f1mxto": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 208
                },
                "to": {
                  "side": "w",
                  "at": 1872
                },
                "corners": [
                  {
                    "x": 660.7879441171442,
                    "y": 208
                  },
                  {
                    "x": 660.7879441171442,
                    "y": 1872
                  }
                ],
                "shaped": true
              },
              "link-uywc9z": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1208
                },
                "to": {
                  "side": "w",
                  "at": 1208
                },
                "shaped": true
              },
              "link-ymhuee": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 672
                },
                "to": {
                  "side": "w",
                  "at": 1040
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 672
                  },
                  {
                    "x": 1208,
                    "y": 1040
                  }
                ],
                "shaped": true
              }
            },
            "strokes": {
              "link-4g1sss": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-wnc0f0": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-37b1wf": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-yahvvt": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-5asz6z": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-9iebh7": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-6ktwsp": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9sb6zn": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-xq0178": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-tegqo0": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-x79vps": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-kgp9x4": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-riudpm": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-hvnced": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-mxtdgs": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-7p48cm": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7v9lvt": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-obnbzi": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-vkesx3": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-zwgsvv": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-gjuyjz": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-dty6om": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-cqvdbr": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-culm1b": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-k1h4w9": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-0p89qv": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-wn9q09": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-x1nxo3": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-5h8bjq": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-3izp5u": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-d3huvj": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-340zuy": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-9lk44h": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-od2b2b": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-q7sf8i": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-0h4vvf": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-2ldy4o": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-hj2s8p": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-05d6le": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9foyzf": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-dgw28d": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-en29cx": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-91yn8m": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-8tfp45": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-cteamz": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9fdrm8": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9i89k2": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-mu0esj": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-9h2d26": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-xwzexi": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-o0k5nm": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-k3e0gg": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-uywc9z": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-ymhuee": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-f1mxto": {
                "color": "#00b0f0",
                "dash": ""
              }
            },
            "links": [
              {
                "id": "link-4g1sss",
                "from": "mark-ntdsm4",
                "to": "mark-nyn77s",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-yahvvt",
                "from": "mark-ntdsm4",
                "to": "mark-fh4dru",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5asz6z",
                "from": "mark-ntdsm4",
                "to": "mark-jpxwmi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9iebh7",
                "from": "mark-ntdsm4",
                "to": "mark-a0dkqu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-6ktwsp",
                "from": "mark-7cyq63",
                "to": "mark-7q73pi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9sb6zn",
                "from": "mark-7cyq63",
                "to": "mark-a0dkqu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-xq0178",
                "from": "mark-7cyq63",
                "to": "mark-fh4dru",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-tegqo0",
                "from": "mark-7cyq63",
                "to": "mark-jpxwmi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-x79vps",
                "from": "mark-fh4dru",
                "to": "mark-9vza51",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-kgp9x4",
                "from": "mark-ntdsm4",
                "to": "mark-7kncot",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-riudpm",
                "from": "mark-nyn77s",
                "to": "mark-7kncot",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-hvnced",
                "from": "mark-fh4dru",
                "to": "mark-edi5w9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7p48cm",
                "from": "mark-a0dkqu",
                "to": "mark-83mxzl",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7v9lvt",
                "from": "mark-a0dkqu",
                "to": "mark-usdodf",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-obnbzi",
                "from": "mark-uzo7er",
                "to": "mark-1m1clu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vkesx3",
                "from": "mark-a0dkqu",
                "to": "mark-1m1clu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-zwgsvv",
                "from": "mark-jpxwmi",
                "to": "mark-1m1clu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-gjuyjz",
                "from": "mark-uzo7er",
                "to": "mark-xz21nc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-dty6om",
                "from": "mark-a0dkqu",
                "to": "mark-xz21nc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-cqvdbr",
                "from": "mark-jpxwmi",
                "to": "mark-xz21nc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-culm1b",
                "from": "mark-nyn77s",
                "to": "mark-e8ob1x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-k1h4w9",
                "from": "mark-a0dkqu",
                "to": "mark-e8ob1x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-0p89qv",
                "from": "mark-jpxwmi",
                "to": "mark-e8ob1x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-wn9q09",
                "from": "mark-a0dkqu",
                "to": "mark-y4io9v",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-x1nxo3",
                "from": "mark-a0dkqu",
                "to": "mark-udcx7g",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5h8bjq",
                "from": "mark-uzo7er",
                "to": "mark-oxu5wo",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-3izp5u",
                "from": "mark-a0dkqu",
                "to": "mark-oxu5wo",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-d3huvj",
                "from": "mark-jpxwmi",
                "to": "mark-oxu5wo",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-340zuy",
                "from": "mark-uzo7er",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9lk44h",
                "from": "mark-nyn77s",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-od2b2b",
                "from": "mark-jpxwmi",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-q7sf8i",
                "from": "mark-a0dkqu",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-0h4vvf",
                "from": "mark-uzo7er",
                "to": "mark-a1ftbz",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-2ldy4o",
                "from": "mark-jpxwmi",
                "to": "mark-a1ftbz",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-hj2s8p",
                "from": "mark-uzo7er",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-05d6le",
                "from": "mark-nyn77s",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9foyzf",
                "from": "mark-fh4dru",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-dgw28d",
                "from": "mark-jpxwmi",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-en29cx",
                "from": "mark-a0dkqu",
                "to": "mark-2lnlma",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-91yn8m",
                "from": "mark-uzo7er",
                "to": "mark-41dhia",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-8tfp45",
                "from": "mark-jpxwmi",
                "to": "mark-41dhia",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-cteamz",
                "from": "mark-a0dkqu",
                "to": "mark-41dhia",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9fdrm8",
                "from": "mark-jpxwmi",
                "to": "mark-rbbmpy",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9i89k2",
                "from": "mark-a0dkqu",
                "to": "mark-rbbmpy",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-mu0esj",
                "from": "mark-7kncot",
                "to": "mark-rbbmpy",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9h2d26",
                "from": "mark-jpxwmi",
                "to": "mark-hafcui",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-xwzexi",
                "from": "mark-a0dkqu",
                "to": "mark-hafcui",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-o0k5nm",
                "from": "mark-jpxwmi",
                "to": "mark-zefsmp",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-k3e0gg",
                "from": "mark-a0dkqu",
                "to": "mark-dkk8y7",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-f1mxto",
                "from": "mark-a0dkqu",
                "to": "mark-3rdq27",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-uywc9z",
                "from": "mark-a1ftbz",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ymhuee",
                "from": "mark-e8ob1x",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              }
            ],
            "stack": {
              "back": [],
              "front": [
                "mark-4w4zv7"
              ]
            },
            "icons": {},
            "poses": {},
            "fixed": {
              "mark-kb2xru": true,
              "mark-hslevg": true,
              "mark-bs1d9e": true,
              "mark-uzflsj": true
            },
            "canvas": {
              "x": 0,
              "y": -240,
              "width": 2800,
              "height": 4216
            }
          },
          "versions": []
        },
        {
          "id": "mifa-2026-12-ga",
          "document": {
            "project": {
              "name": "2026_12_GA",
              "plant": "Eisenach",
              "shop": "General Assembly",
              "scenario": "Current",
              "rate": "20",
              "shifts": "2",
              "perDay": "",
              "diversity": "",
              "updated": ""
            },
            "flows": [],
            "positions": {},
            "glyphs": {},
            "marks": [
              {
                "id": "mark-bs1d9e",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": -24,
                "y": -376,
                "width": 1456,
                "height": 416,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-hslevg",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": -24,
                "y": 152,
                "width": 1456,
                "height": 2176,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-b0lufy",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -104,
                "y": -208,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-f2cmlu",
                "name": "DOCK 1W1 (101-105)\n",
                "symbol": "rectangle",
                "x": -137,
                "y": -241,
                "width": 104,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-o79t8s",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 75,
                "y": -244,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-fwnuc7",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 75,
                "y": -218,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-5zwdwj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 80,
                "y": -240,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ntdsm4",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 107,
                "y": -211,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-7cyq63",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 104,
                "y": -240,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-t49guy",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 77,
                "y": -213,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-x8h2hs",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -16,
                "y": -226,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-jathmt",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 32,
                "y": -226,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-qdyb84",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -3,
                "y": -200,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-2czel0",
                "name": "E100",
                "symbol": "rectangle",
                "x": 808,
                "y": -352,
                "width": 85,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-8axv3g",
                "name": "E70",
                "symbol": "rectangle",
                "x": 776,
                "y": 168,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-d3wjty",
                "name": "E50",
                "symbol": "rectangle",
                "x": 493,
                "y": 1166,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-7ip4bz",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -104,
                "y": 520,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-lsl870",
                "name": "DOCK 7N1\n",
                "symbol": "rectangle",
                "x": -84,
                "y": 487,
                "width": 53,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-51cbyw",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 91,
                "y": 484,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-gwyicc",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 91,
                "y": 510,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-s1pziw",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 96,
                "y": 488,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-4n4527",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 123,
                "y": 517,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-el2cv8",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 120,
                "y": 488,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ah5pr5",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 93,
                "y": 515,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-gadhui",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -16,
                "y": 502,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-woo2nu",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 32,
                "y": 502,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-t26hq0",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -3,
                "y": 528,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-8mhe9c",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -104,
                "y": 665,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-dhdai3",
                "name": "DOCK 7W1\n",
                "symbol": "rectangle",
                "x": -84,
                "y": 632,
                "width": 55,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-1sh5v4",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 91,
                "y": 629,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-sztnta",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 91,
                "y": 655,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-cc3wqj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 96,
                "y": 633,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-3ar1kv",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 123,
                "y": 662,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-n6u413",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 120,
                "y": 633,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-jee2we",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 93,
                "y": 660,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-9i6ymw",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -16,
                "y": 647,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-1ub6mt",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 32,
                "y": 647,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-gkkxor",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -3,
                "y": 673,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-rw16kl",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -104,
                "y": 1400,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-dag5nm",
                "name": "DOCK 5S1\n",
                "symbol": "rectangle",
                "x": -82,
                "y": 1367,
                "width": 50,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-u6ec4u",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 91,
                "y": 1364,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-xrbq41",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 91,
                "y": 1390,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-n8w25i",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 96,
                "y": 1368,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-urz0bw",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 123,
                "y": 1397,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-i93vzt",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 120,
                "y": 1368,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-rvgmee",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 93,
                "y": 1395,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-url1tw",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -16,
                "y": 1382,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-5m71xc",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 32,
                "y": 1382,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-efwvy4",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -3,
                "y": 1408,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-yqfa6d",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -104,
                "y": 1545,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-ozeaxe",
                "name": "DOCK 5O1\n",
                "symbol": "rectangle",
                "x": -83,
                "y": 1512,
                "width": 53,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-rjyrg9",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 91,
                "y": 1509,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-c1vubw",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 91,
                "y": 1535,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-3cb1x3",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 96,
                "y": 1513,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ylbuqi",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 123,
                "y": 1542,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ke15mg",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 120,
                "y": 1513,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-l6yt4u",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 93,
                "y": 1540,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-m3z07x",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -16,
                "y": 1527,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-kz3ssw",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 32,
                "y": 1527,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-ldm1v6",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -3,
                "y": 1553,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-7pgtem",
                "name": "Step 1",
                "symbol": "rectangle",
                "x": -4,
                "y": -456,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-ti0jxs",
                "name": "Step 2",
                "symbol": "rectangle",
                "x": 232,
                "y": -456,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-jnkdua",
                "name": "Step 3",
                "symbol": "rectangle",
                "x": 711,
                "y": -456,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-utepfw",
                "name": "Step 4",
                "symbol": "rectangle",
                "x": 901,
                "y": -456,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-cjd32k",
                "name": "Step 5",
                "symbol": "rectangle",
                "x": 1104,
                "y": -456,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-6xt900",
                "name": "Step 6",
                "symbol": "rectangle",
                "x": 1246,
                "y": -456,
                "width": 112,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-dss6b2",
                "name": "Line",
                "symbol": "rectangle",
                "x": 1573,
                "y": -456,
                "width": 73,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-ydy323",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -106,
                "y": 746,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-qh1cpi",
                "name": "DOCK 7NX\n",
                "symbol": "rectangle",
                "x": -85,
                "y": 713,
                "width": 53,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-41pv8u",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 89,
                "y": 710,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-ibolc8",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 89,
                "y": 736,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-6mvtyk",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 94,
                "y": 714,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-zhb9jh",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 121,
                "y": 743,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-w245kx",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 118,
                "y": 714,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-on9ho1",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 91,
                "y": 741,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ej8kt1",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -18,
                "y": 728,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-9f9l1b",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 30,
                "y": 728,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-h8bqtq",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -5,
                "y": 754,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-jr6acp",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": -24,
                "y": 2336,
                "width": 688,
                "height": 352,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-z89m4r",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -103,
                "y": 2496,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-dds3ej",
                "name": "Dock 4W1\n",
                "symbol": "rectangle",
                "x": -107,
                "y": 2463,
                "width": 50,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-aimzxl",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 92,
                "y": 2460,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-jtxjlx",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 92,
                "y": 2486,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-ypff1y",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 97,
                "y": 2464,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-d3tim2",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 124,
                "y": 2493,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-0leupt",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 121,
                "y": 2464,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-wixavz",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 94,
                "y": 2491,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-zggzqj",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -15,
                "y": 2478,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-jgbhfz",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 33,
                "y": 2478,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-ygmlnm",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -2,
                "y": 2504,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-fzk7qj",
                "name": "E42",
                "symbol": "rectangle",
                "x": 96,
                "y": 2344,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-q3ebrq",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": -24,
                "y": 2696,
                "width": 688,
                "height": 352,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-2e4omy",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -103,
                "y": 2856,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-gy55pt",
                "name": "Dock PHL\n",
                "symbol": "rectangle",
                "x": -105,
                "y": 2823,
                "width": 47,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-piy017",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 92,
                "y": 2820,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-f5txps",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 92,
                "y": 2846,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-wf9i73",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 97,
                "y": 2824,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-pnloql",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 124,
                "y": 2853,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-4c6g05",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 121,
                "y": 2824,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-blsl4m",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 94,
                "y": 2851,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-ry2o4m",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -15,
                "y": 2838,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-u2bpa9",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 33,
                "y": 2838,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-x64du5",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -2,
                "y": 2864,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-7f7ye5",
                "name": "E54",
                "symbol": "rectangle",
                "x": 93,
                "y": 2712,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-qmabya",
                "name": "Supplier",
                "symbol": "rectangle",
                "x": -24,
                "y": 3064,
                "width": 688,
                "height": 352,
                "artwork": "process-supplier"
              },
              {
                "id": "mark-40n5i5",
                "name": "Truck, mixed full",
                "symbol": "rectangle",
                "x": -103,
                "y": 3224,
                "width": 80,
                "height": 27,
                "artwork": "materials-truck-mixed-full",
                "flip": true
              },
              {
                "id": "mark-ctdb6n",
                "name": "Dock 3E1\n",
                "symbol": "rectangle",
                "x": -104,
                "y": 3191,
                "width": 46,
                "height": 28,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-meum4g",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 92,
                "y": 3188,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-2x4zs8",
                "name": "Controlled inventory: Big COntainers empty",
                "symbol": "rectangle",
                "x": 92,
                "y": 3214,
                "width": 56,
                "height": 26,
                "artwork": "inventories-controlled-inventory-big-containers-empty",
                "flip": true
              },
              {
                "id": "mark-3rn9y9",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 97,
                "y": 3192,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-iiv7md",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 124,
                "y": 3221,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-1k230a",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 121,
                "y": 3192,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-8sf9z7",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 94,
                "y": 3219,
                "width": 23,
                "height": 17,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-v64m5m",
                "name": "Small Boxes delivered by Forklift full",
                "symbol": "rectangle",
                "x": -15,
                "y": 3206,
                "width": 40,
                "height": 16,
                "artwork": "materials-forklift-sb-full"
              },
              {
                "id": "mark-vmlbdk",
                "name": "Big Container delivered by Forklift full",
                "symbol": "rectangle",
                "x": 33,
                "y": 3206,
                "width": 32,
                "height": 15,
                "artwork": "material-big-container-delivered-by-forklift-full"
              },
              {
                "id": "mark-gogdn9",
                "name": "Recieving check",
                "symbol": "rectangle",
                "x": -2,
                "y": 3232,
                "width": 56,
                "height": 10,
                "shape": "text",
                "font": 8
              },
              {
                "id": "mark-emhyii",
                "name": "E30",
                "symbol": "rectangle",
                "x": 350,
                "y": 3080,
                "width": 64,
                "height": 45,
                "shape": "text",
                "font": 36,
                "tracking": 2
              },
              {
                "id": "mark-zdlyhd",
                "name": "",
                "symbol": "rectangle",
                "x": -24,
                "y": 1158,
                "width": 1456,
                "height": 2,
                "shape": "line",
                "fill": "none",
                "weight": 2
              },
              {
                "id": "mark-nyn77s",
                "name": "",
                "symbol": "rectangle",
                "x": 215,
                "y": -312,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-dumej3",
                "name": "WG0\nSB HBR\n",
                "symbol": "rectangle",
                "x": 275,
                "y": -306,
                "width": 36,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-a9pfgv",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 223,
                "y": -264,
                "width": 40,
                "height": 88,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-qq0ya6",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 263,
                "y": -264,
                "width": 40,
                "height": 88,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-nez48g",
                "name": "Truck Preparation Area",
                "symbol": "rectangle",
                "x": 311,
                "y": -264,
                "width": 40,
                "height": 88,
                "artwork": "process-truck-preparation-area"
              },
              {
                "id": "mark-7mnp8o",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 223,
                "y": -256,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-w8k65j",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 223,
                "y": -224,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-2mxe3t",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 247,
                "y": -256,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ii4981",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 247,
                "y": -192,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-p9w0uu",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 223,
                "y": -192,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-w4gm1t",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 247,
                "y": -256,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-x4yv16",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 271,
                "y": -256,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-t37nsd",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 271,
                "y": -224,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-2lqx3l",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 287,
                "y": -192,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-0ln7rj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 271,
                "y": -192,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-l74wjr",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 287,
                "y": -256,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-90pr7x",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 287,
                "y": -224,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-wfm5mk",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 319,
                "y": -256,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-iwfh4p",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 319,
                "y": -224,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-75h0f5",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 335,
                "y": -192,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ayjxvh",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 319,
                "y": -192,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-flivn0",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 335,
                "y": -256,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-sflcrj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 335,
                "y": -224,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-tnaar7",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 247,
                "y": -224,
                "width": 16,
                "height": 16,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-a0dkqu",
                "name": "",
                "symbol": "rectangle",
                "x": 216,
                "y": -144,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-j0uk1k",
                "name": "WG1\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 246,
                "y": -138,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-rnawtr",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 245,
                "y": -98,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-0lazb0",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 245,
                "y": -50,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-7q73pi",
                "name": "",
                "symbol": "rectangle",
                "x": 425,
                "y": 584,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-nf2p5p",
                "name": "WG7\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 455,
                "y": 590,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-d8f3fg",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 454,
                "y": 630,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-wl81kg",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 454,
                "y": 678,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-fh4dru",
                "name": "",
                "symbol": "rectangle",
                "x": 392,
                "y": 1544,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-crewpd",
                "name": "E50 / WG5\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 424,
                "y": 1550,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-v50ae1",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 421,
                "y": 1590,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-6lvu3k",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 421,
                "y": 1638,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-jpxwmi",
                "name": "",
                "symbol": "rectangle",
                "x": 400,
                "y": 1952,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-9h2cxm",
                "name": "HRL\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 430,
                "y": 1958,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-skthpl",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 429,
                "y": 1998,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-gj7e9t",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 429,
                "y": 2046,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-75pud2",
                "name": "",
                "symbol": "rectangle",
                "x": 434,
                "y": 3146,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-m369su",
                "name": "WPL\nLV&SB Ground Store\n",
                "symbol": "rectangle",
                "x": 465,
                "y": 3152,
                "width": 101,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-5scc8h",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 463,
                "y": 3192,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-dfqgdv",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 463,
                "y": 3240,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-4qp68x",
                "name": "",
                "symbol": "rectangle",
                "x": 384,
                "y": 2776,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-2xt4wq",
                "name": "E54\nLV HBR\n",
                "symbol": "rectangle",
                "x": 450,
                "y": 2782,
                "width": 36,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-4i2uds",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 413,
                "y": 2822,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-bjv3zc",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 413,
                "y": 2870,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-v4aer1",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 416,
                "y": 2824,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-9vza51",
                "name": "",
                "symbol": "rectangle",
                "x": 728,
                "y": 2072,
                "width": 144,
                "height": 144,
                "shape": "rectangle"
              },
              {
                "id": "mark-zv6d0x",
                "name": "WE6\nLV Ground Store (Level 6)\n",
                "symbol": "rectangle",
                "x": 738,
                "y": 2078,
                "width": 123,
                "height": 42,
                "shape": "text",
                "font": 11
              },
              {
                "id": "mark-r2ukn5",
                "name": "Controlled inventory: Small Boxes full",
                "symbol": "rectangle",
                "x": 757,
                "y": 2118,
                "width": 96,
                "height": 88,
                "artwork": "inventories-controlled-inventory-small-boxes-full"
              },
              {
                "id": "mark-us2u1h",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 757,
                "y": 2166,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-zs6679",
                "name": "Controlled inventory: Big COntainers full",
                "symbol": "rectangle",
                "x": 760,
                "y": 2120,
                "width": 88,
                "height": 32,
                "artwork": "inventories-controlled-inventory-big-containers-full"
              },
              {
                "id": "mark-7kncot",
                "name": "",
                "symbol": "rectangle",
                "x": 752,
                "y": -304,
                "width": 184,
                "height": 128,
                "shape": "rectangle"
              },
              {
                "id": "mark-uzo7er",
                "name": "Supermarket\nSG1/SG0/E10/E12\n HBR, Flow Racks, Pallets\n\n",
                "symbol": "rectangle",
                "x": 772,
                "y": -307,
                "width": 151,
                "height": 88,
                "shape": "text"
              },
              {
                "id": "mark-w8lrxr",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 791,
                "y": -232,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-19b0nf",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 764,
                "y": -232,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-vxsd93",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 845,
                "y": -232,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-yra8tj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 818,
                "y": -232,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-78n2y1",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 900,
                "y": -232,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-5svvyv",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 873,
                "y": -232,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-edi5w9",
                "name": "",
                "symbol": "rectangle",
                "x": 808,
                "y": 1728,
                "width": 184,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-m7txjy",
                "name": "Supermarket\nSG6\n Ground Store\n\n",
                "symbol": "rectangle",
                "x": 865,
                "y": 1725,
                "width": 87,
                "height": 88,
                "shape": "text"
              },
              {
                "id": "mark-9a9pjs",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 849,
                "y": 1784,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-jrkef5",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 822,
                "y": 1784,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-i7zr9j",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 903,
                "y": 1784,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-fye345",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 876,
                "y": 1784,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-a4df0n",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 958,
                "y": 1784,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-enems5",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 931,
                "y": 1784,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-4w4zv7",
                "name": "112\nSEQ \nMiddle Console\n",
                "symbol": "rectangle",
                "x": 1108,
                "y": -300,
                "width": 76,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-83mxzl",
                "name": "",
                "symbol": "rectangle",
                "x": 1088,
                "y": -304,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-4bpmox",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1112,
                "y": -248,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-ihfgfs",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1144,
                "y": -246.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-usdodf",
                "name": "",
                "symbol": "rectangle",
                "x": 1084,
                "y": -204,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-t6knik",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1133,
                "y": -146.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-53x9cw",
                "name": "111\nSEQ \nVizor\n",
                "symbol": "rectangle",
                "x": 1130,
                "y": -200,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-1m1clu",
                "name": "",
                "symbol": "rectangle",
                "x": 1088,
                "y": 328,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-dhuyng",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1112,
                "y": 384,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-q0v4u4",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1144,
                "y": 385.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-mns587",
                "name": "RKV\nSEQ \nCooling Module\n",
                "symbol": "rectangle",
                "x": 1104,
                "y": 332,
                "width": 79,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-xz21nc",
                "name": "",
                "symbol": "rectangle",
                "x": 1084,
                "y": 428,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-1f56wn",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1108,
                "y": 484,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-xbxj4e",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1140,
                "y": 485.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-n9u85x",
                "name": "RBB\nSEQ \nPOM\n",
                "symbol": "rectangle",
                "x": 1130,
                "y": 432,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-e8ob1x",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 640,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-j02283",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1122,
                "y": 694,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-yg8kok",
                "name": "RDR\nSEQ\nDoor\n",
                "symbol": "rectangle",
                "x": 1126,
                "y": 645,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-y4io9v",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 756,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-yvdkqc",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1129,
                "y": 813.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-g8kyd4",
                "name": "RMH\nSEQ\nML Rear Axle\n",
                "symbol": "rectangle",
                "x": 1110,
                "y": 761,
                "width": 64,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-udcx7g",
                "name": "",
                "symbol": "rectangle",
                "x": 1082,
                "y": 847,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-w304x2",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1131,
                "y": 904.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-88snfu",
                "name": "RTV\nSEQ\nDoor Panels\n",
                "symbol": "rectangle",
                "x": 1118,
                "y": 852,
                "width": 59,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-oxu5wo",
                "name": "",
                "symbol": "rectangle",
                "x": 1080,
                "y": 944,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-3ie2qt",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1104,
                "y": 1000,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-3a708c",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1136,
                "y": 1001.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-z1ms9s",
                "name": "KBB\nKIT\nPOM\n",
                "symbol": "rectangle",
                "x": 1132,
                "y": 949,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-efy1ah",
                "name": "",
                "symbol": "rectangle",
                "x": 1239,
                "y": 1044,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-pepp95",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1264,
                "y": 1108,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-dsejrr",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1296,
                "y": 1109.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-vnqmeu",
                "name": "KDR\nKIT\nDoor\n",
                "symbol": "rectangle",
                "x": 1293,
                "y": 1058,
                "width": 25,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-a1ftbz",
                "name": "",
                "symbol": "rectangle",
                "x": 1128,
                "y": 1384,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-wdgacx",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1170,
                "y": 1438,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-nb2axm",
                "name": "BCP\nSEQ\nCockpit\n",
                "symbol": "rectangle",
                "x": 1169,
                "y": 1390,
                "width": 37,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-2lnlma",
                "name": "",
                "symbol": "rectangle",
                "x": 1128,
                "y": 1488,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-rp3ezm",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1170,
                "y": 1542,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-sqsbug",
                "name": "RSW\nSEQ\nHeadlights\n",
                "symbol": "rectangle",
                "x": 1164,
                "y": 1495,
                "width": 53,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-41dhia",
                "name": "",
                "symbol": "rectangle",
                "x": 1128,
                "y": 1584,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-1gm1uj",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1152,
                "y": 1648,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-zf7tv3",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1184,
                "y": 1649.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-84q4dx",
                "name": "RZB\nSEQ\nBeipack\n",
                "symbol": "rectangle",
                "x": 1177,
                "y": 1599,
                "width": 38,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-rbbmpy",
                "name": "",
                "symbol": "rectangle",
                "x": 1127,
                "y": 1680,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-fpik95",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1151,
                "y": 1744,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-tp81d7",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1183,
                "y": 1745.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-hi1mp8",
                "name": "RM1\nSEQ\nEDU\n",
                "symbol": "rectangle",
                "x": 1184,
                "y": 1696,
                "width": 23,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-hafcui",
                "name": "",
                "symbol": "rectangle",
                "x": 1128,
                "y": 1800,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-dbnsl5",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1177,
                "y": 1857.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-17njbt",
                "name": "REM\nSEQ\nTrim\n",
                "symbol": "rectangle",
                "x": 1183,
                "y": 1806,
                "width": 23,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-zefsmp",
                "name": "",
                "symbol": "rectangle",
                "x": 1128,
                "y": 1896,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-dayfdm",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1177,
                "y": 1953.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-47e0g6",
                "name": "RIT\nSEQ\nCarpet & ISO\n",
                "symbol": "rectangle",
                "x": 1156,
                "y": 1905,
                "width": 65,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-dkk8y7",
                "name": "",
                "symbol": "rectangle",
                "x": 1128,
                "y": 1992,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-rjifeo",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1177,
                "y": 2049.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-e90suz",
                "name": "104\nSEQ\nRadaussterller\n",
                "symbol": "rectangle",
                "x": 1156,
                "y": 2002,
                "width": 69,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-3rdq27",
                "name": "",
                "symbol": "rectangle",
                "x": 1126,
                "y": 2086,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-81e9e7",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1175,
                "y": 2143.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-q59acv",
                "name": "103\nSEQ\nDoor claddings\n",
                "symbol": "rectangle",
                "x": 1148,
                "y": 2096,
                "width": 74,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-x04xoa",
                "name": "",
                "symbol": "rectangle",
                "x": 1128,
                "y": 2200,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-wh3c53",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1177,
                "y": 2257.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-6oap6z",
                "name": "RIS\nSEQ\nISO Sttirnwand\n",
                "symbol": "rectangle",
                "x": 1147,
                "y": 2211,
                "width": 72,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-a45qkn",
                "name": "",
                "symbol": "rectangle",
                "x": 1240,
                "y": 1208,
                "width": 104,
                "height": 88,
                "shape": "rectangle"
              },
              {
                "id": "mark-sitykl",
                "name": "Small Boxes (Pallet) full",
                "symbol": "rectangle",
                "x": 1265,
                "y": 1272,
                "width": 20,
                "height": 19,
                "artwork": "inventories-small-boxes-pallet-full"
              },
              {
                "id": "mark-uboxja",
                "name": "Big Contailner or Large Volume full",
                "symbol": "rectangle",
                "x": 1297,
                "y": 1273.5,
                "width": 20,
                "height": 15,
                "artwork": "inventories-big-contailner-or-large-volume-full"
              },
              {
                "id": "mark-5t1006",
                "name": "KCP\nKIT\nCockpit\n",
                "symbol": "rectangle",
                "x": 1290,
                "y": 1223,
                "width": 37,
                "height": 38,
                "shape": "text",
                "font": 11,
                "leading": 0.85
              },
              {
                "id": "mark-oy58s9",
                "name": "Production line in sequences",
                "symbol": "rectangle",
                "x": 1560,
                "y": -392,
                "width": 48,
                "height": 3824,
                "artwork": "process-production-line-in-sequences"
              },
              {
                "id": "mark-uzflsj",
                "name": "",
                "symbol": "rectangle",
                "x": 616,
                "y": 40,
                "width": 184,
                "height": 120,
                "shape": "rectangle"
              },
              {
                "id": "mark-30bpoz",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 72,
                "y": -248,
                "width": 88,
                "height": 56
              },
              {
                "id": "mark-c4u8nv",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 93,
                "y": 3186,
                "width": 64,
                "height": 56
              },
              {
                "id": "mark-d1ln2i",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 88,
                "y": 2458,
                "width": 72,
                "height": 56
              },
              {
                "id": "mark-1npe1a",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 88,
                "y": 1504,
                "width": 72,
                "height": 64
              },
              {
                "id": "mark-vfxhlz",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 88,
                "y": 1360,
                "width": 72,
                "height": 64
              },
              {
                "id": "mark-03zoko",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 88,
                "y": 480,
                "width": 72,
                "height": 64
              },
              {
                "id": "mark-y9jm13",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 88,
                "y": 704,
                "width": 72,
                "height": 64
              },
              {
                "id": "mark-8pxrtl",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 88,
                "y": 624,
                "width": 72,
                "height": 64
              },
              {
                "id": "mark-x5ra7x",
                "name": "",
                "symbol": "rectangle",
                "shape": "rectangle",
                "x": 88,
                "y": 2816,
                "width": 72,
                "height": 64
              }
            ],
            "sizes": {},
            "bends": {
              "link-4g1sss": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": 112
                },
                "corners": [
                  {
                    "x": 192,
                    "y": 112
                  },
                  {
                    "x": 191,
                    "y": 112
                  }
                ],
                "shaped": true
              },
              "link-wnc0f0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80.5
                },
                "to": {
                  "side": "w",
                  "at": 203
                },
                "corners": [
                  {
                    "x": 437.135065507987,
                    "y": 80.5
                  },
                  {
                    "x": 437.135065507987,
                    "y": 203
                  }
                ],
                "shaped": true
              },
              "link-37b1wf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 110.5
                },
                "to": {
                  "side": "w",
                  "at": 203
                },
                "corners": [
                  {
                    "x": 425.17462546276727,
                    "y": 110.5
                  },
                  {
                    "x": 425.17462546276727,
                    "y": 203
                  }
                ],
                "shaped": true
              },
              "link-yahvvt": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": 1200
                },
                "corners": [
                  {
                    "x": 160,
                    "y": 112
                  },
                  {
                    "x": 160,
                    "y": 152
                  },
                  {
                    "x": 440,
                    "y": 152
                  },
                  {
                    "x": 440,
                    "y": 1200
                  }
                ],
                "shaped": true
              },
              "link-5asz6z": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": 1344
                },
                "corners": [
                  {
                    "x": 160,
                    "y": 112
                  },
                  {
                    "x": 160,
                    "y": 152
                  },
                  {
                    "x": 440,
                    "y": 152
                  },
                  {
                    "x": 440,
                    "y": 1344
                  }
                ],
                "shaped": true
              },
              "link-9iebh7": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 112
                },
                "to": {
                  "side": "w",
                  "at": 200
                },
                "corners": [
                  {
                    "x": 160,
                    "y": 112
                  },
                  {
                    "x": 160,
                    "y": 200
                  }
                ],
                "shaped": true
              },
              "link-6ktwsp": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 464
                },
                "corners": [
                  {
                    "x": 176.4,
                    "y": 80
                  },
                  {
                    "x": 176.4,
                    "y": 464
                  }
                ],
                "shaped": true
              },
              "link-9sb6zn": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 176
                },
                "corners": [
                  {
                    "x": 176,
                    "y": 80
                  },
                  {
                    "x": 176,
                    "y": 176
                  }
                ],
                "shaped": true
              },
              "link-xq0178": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 1152
                },
                "corners": [
                  {
                    "x": 176,
                    "y": 80
                  },
                  {
                    "x": 176,
                    "y": 1152
                  }
                ],
                "shaped": true
              },
              "link-tegqo0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 1304
                },
                "corners": [
                  {
                    "x": 176,
                    "y": 80
                  },
                  {
                    "x": 176,
                    "y": 1304
                  }
                ],
                "shaped": true
              },
              "link-x79vps": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1210
                },
                "to": {
                  "side": "w",
                  "at": 1210
                },
                "shaped": true
              },
              "link-kgp9x4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 111
                },
                "to": {
                  "side": "w",
                  "at": 16
                },
                "corners": [
                  {
                    "x": 160,
                    "y": 111
                  },
                  {
                    "x": 160,
                    "y": 152
                  },
                  {
                    "x": 440,
                    "y": 152
                  },
                  {
                    "x": 440,
                    "y": 16
                  }
                ],
                "shaped": true
              },
              "link-riudpm": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 72
                },
                "to": {
                  "side": "w",
                  "at": 40
                },
                "shaped": true
              },
              "link-hvnced": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1152
                },
                "to": {
                  "side": "w",
                  "at": 1192
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1152
                  },
                  {
                    "x": 624,
                    "y": 1152
                  },
                  {
                    "x": 782.8,
                    "y": 1152
                  },
                  {
                    "x": 782.8,
                    "y": 1192
                  }
                ],
                "shaped": true
              },
              "link-mxtdgs": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 182
                },
                "to": {
                  "side": "w",
                  "at": 31
                },
                "corners": [
                  {
                    "x": 686.4,
                    "y": 182
                  },
                  {
                    "x": 686.4,
                    "y": 31
                  }
                ],
                "shaped": true
              },
              "link-7p48cm": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 88
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 88
                  }
                ],
                "shaped": true
              },
              "link-7v9lvt": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 176
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 176
                  },
                  {
                    "x": 1004,
                    "y": 176
                  },
                  {
                    "x": 1004,
                    "y": 176
                  }
                ],
                "shaped": true
              },
              "link-obnbzi": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 480
                },
                "corners": [
                  {
                    "x": 1035.291065881146,
                    "y": 48
                  },
                  {
                    "x": 1035.291065881146,
                    "y": 480
                  }
                ],
                "shaped": true
              },
              "link-vkesx3": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 440
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 440
                  }
                ],
                "shaped": true
              },
              "link-zwgsvv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 480
                },
                "corners": [
                  {
                    "x": 616.6424111765712,
                    "y": 1368
                  },
                  {
                    "x": 616.6424111765712,
                    "y": 480
                  }
                ],
                "shaped": true
              },
              "link-gjuyjz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 568
                },
                "corners": [
                  {
                    "x": 1037.7435954889559,
                    "y": 48
                  },
                  {
                    "x": 1037.7435954889559,
                    "y": 568
                  }
                ],
                "shaped": true
              },
              "link-dty6om": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 576
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 576
                  },
                  {
                    "x": 624,
                    "y": 576
                  },
                  {
                    "x": 624,
                    "y": 576
                  }
                ],
                "shaped": true
              },
              "link-cqvdbr": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 576
                },
                "corners": [
                  {
                    "x": 619.0949407843808,
                    "y": 1368
                  },
                  {
                    "x": 619.0949407843808,
                    "y": 576
                  }
                ],
                "shaped": true
              },
              "link-culm1b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 72
                },
                "to": {
                  "side": "w",
                  "at": 664
                },
                "corners": [
                  {
                    "x": 723.3894503956096,
                    "y": 72
                  },
                  {
                    "x": 723.3894503956096,
                    "y": 168.87491950847982
                  },
                  {
                    "x": 936,
                    "y": 168.87491950847982
                  },
                  {
                    "x": 936,
                    "y": 664
                  }
                ],
                "shaped": true
              },
              "link-k1h4w9": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 245
                },
                "to": {
                  "side": "w",
                  "at": 656
                },
                "corners": [
                  {
                    "x": 934.2449953879164,
                    "y": 245
                  },
                  {
                    "x": 934.2449953879164,
                    "y": 656
                  }
                ],
                "shaped": true
              },
              "link-0p89qv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 648
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 648
                  }
                ],
                "shaped": true
              },
              "link-wn9q09": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 776
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 776
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 776
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 776
                  }
                ],
                "shaped": true
              },
              "link-x1nxo3": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 840
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 840
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 840
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 840
                  }
                ],
                "shaped": true
              },
              "link-5h8bjq": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 944
                },
                "corners": [
                  {
                    "x": 1037.7435954889556,
                    "y": 48
                  },
                  {
                    "x": 1037.7435954889556,
                    "y": 944
                  }
                ],
                "shaped": true
              },
              "link-3izp5u": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 968
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 968
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 968
                  },
                  {
                    "x": 1006.5946188183001,
                    "y": 968
                  }
                ],
                "shaped": true
              },
              "link-d3huvj": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 960
                },
                "corners": [
                  {
                    "x": 614.1898815687615,
                    "y": 1368
                  },
                  {
                    "x": 614.1898815687615,
                    "y": 960
                  }
                ],
                "shaped": true
              },
              "link-340zuy": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1040
                },
                "corners": [
                  {
                    "x": 947,
                    "y": 48
                  },
                  {
                    "x": 947,
                    "y": 1040
                  }
                ],
                "shaped": true
              },
              "link-9lk44h": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 72
                },
                "to": {
                  "side": "w",
                  "at": 1056
                },
                "corners": [
                  {
                    "x": 723.3274491162895,
                    "y": 72
                  },
                  {
                    "x": 723.3274491162895,
                    "y": 1056
                  }
                ],
                "shaped": true
              },
              "link-od2b2b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1072
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1072
                  }
                ],
                "shaped": true
              },
              "link-q7sf8i": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 1072
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 1072
                  },
                  {
                    "x": 624,
                    "y": 1072
                  },
                  {
                    "x": 624,
                    "y": 1072
                  }
                ],
                "shaped": true
              },
              "link-0h4vvf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1192
                },
                "corners": [
                  {
                    "x": 947,
                    "y": 48
                  },
                  {
                    "x": 947,
                    "y": 1192
                  }
                ],
                "shaped": true
              },
              "link-2ldy4o": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1216
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1216
                  }
                ],
                "shaped": true
              },
              "link-hj2s8p": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1184
                },
                "corners": [
                  {
                    "x": 947,
                    "y": 48
                  },
                  {
                    "x": 947,
                    "y": 1184
                  }
                ],
                "shaped": true
              },
              "link-05d6le": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 64
                },
                "to": {
                  "side": "w",
                  "at": 1208
                },
                "corners": [
                  {
                    "x": 639.9414424507626,
                    "y": 64
                  },
                  {
                    "x": 639.9414424507626,
                    "y": 1208
                  }
                ],
                "shaped": true
              },
              "link-9foyzf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1216
                },
                "to": {
                  "side": "w",
                  "at": 1224
                },
                "corners": [
                  {
                    "x": 626,
                    "y": 1216
                  },
                  {
                    "x": 626,
                    "y": 1224
                  }
                ],
                "shaped": true
              },
              "link-dgw28d": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1224
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1224
                  }
                ],
                "shaped": true
              },
              "link-en29cx": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 1320
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 1288
                  },
                  {
                    "x": 632,
                    "y": 1288
                  },
                  {
                    "x": 632,
                    "y": 1320
                  },
                  {
                    "x": 816,
                    "y": 1320
                  },
                  {
                    "x": 816,
                    "y": 1320
                  }
                ],
                "shaped": true
              },
              "link-91yn8m": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1400
                },
                "corners": [
                  {
                    "x": 1035.0723312420732,
                    "y": 48
                  },
                  {
                    "x": 1035.0723312420732,
                    "y": 1400
                  }
                ],
                "shaped": true
              },
              "link-8tfp45": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1416
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1416
                  }
                ],
                "shaped": true
              },
              "link-cteamz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 1416
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 1416
                  },
                  {
                    "x": 624,
                    "y": 1416
                  },
                  {
                    "x": 624,
                    "y": 1416
                  }
                ],
                "shaped": true
              },
              "link-9fdrm8": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1504
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1504
                  }
                ],
                "shaped": true
              },
              "link-9i89k2": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 1488
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 1488
                  },
                  {
                    "x": 624,
                    "y": 1488
                  },
                  {
                    "x": 624,
                    "y": 1488
                  }
                ],
                "shaped": true
              },
              "link-mu0esj": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 48
                },
                "to": {
                  "side": "w",
                  "at": 1520
                },
                "corners": [
                  {
                    "x": 1035.199203928237,
                    "y": 48
                  },
                  {
                    "x": 1035.199203928237,
                    "y": 1520
                  }
                ],
                "shaped": true
              },
              "link-9h2d26": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1584
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1584
                  }
                ],
                "shaped": true
              },
              "link-xwzexi": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 1600
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 1600
                  },
                  {
                    "x": 624,
                    "y": 1600
                  },
                  {
                    "x": 624,
                    "y": 1600
                  }
                ],
                "shaped": true
              },
              "link-o0k5nm": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1704
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1704
                  }
                ],
                "shaped": true
              },
              "link-k3e0gg": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 1796
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 1796
                  }
                ],
                "shaped": true
              },
              "link-f1mxto": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 224
                },
                "to": {
                  "side": "w",
                  "at": 1872
                },
                "corners": [
                  {
                    "x": 384,
                    "y": 224
                  },
                  {
                    "x": 384,
                    "y": 1872
                  }
                ],
                "shaped": true
              },
              "link-uywc9z": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1208
                },
                "to": {
                  "side": "w",
                  "at": 1208
                },
                "shaped": true
              },
              "link-ymhuee": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 672
                },
                "to": {
                  "side": "w",
                  "at": 1040
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 672
                  },
                  {
                    "x": 1208,
                    "y": 1040
                  }
                ],
                "shaped": true
              },
              "link-22q8wt": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1064
                },
                "to": {
                  "side": "w",
                  "at": 1048
                },
                "corners": [
                  {
                    "x": 1367,
                    "y": 1064
                  },
                  {
                    "x": 1367,
                    "y": 1048
                  }
                ],
                "shaped": true
              },
              "link-y7po1f": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1216
                },
                "to": {
                  "side": "w",
                  "at": 1216
                },
                "shaped": true
              },
              "link-5gll1t": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 56
                },
                "to": {
                  "side": "w",
                  "at": 472
                },
                "corners": [
                  {
                    "x": 1216,
                    "y": 56
                  },
                  {
                    "x": 1216,
                    "y": 472
                  }
                ],
                "shaped": true
              },
              "link-dcupf0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 152
                },
                "to": {
                  "side": "w",
                  "at": 496
                },
                "corners": [
                  {
                    "x": 1212,
                    "y": 152
                  },
                  {
                    "x": 1212,
                    "y": 496
                  }
                ],
                "shaped": true
              },
              "link-dkljq5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 480
                },
                "to": {
                  "side": "w",
                  "at": 560
                },
                "corners": [
                  {
                    "x": 1216,
                    "y": 480
                  },
                  {
                    "x": 1216,
                    "y": 560
                  }
                ],
                "shaped": true
              },
              "link-ubl420": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 776
                },
                "to": {
                  "side": "w",
                  "at": 744
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 776
                  },
                  {
                    "x": 1208,
                    "y": 744
                  }
                ],
                "shaped": true
              },
              "link-zds0ly": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 864
                },
                "to": {
                  "side": "w",
                  "at": 840
                },
                "corners": [
                  {
                    "x": 1210,
                    "y": 864
                  },
                  {
                    "x": 1210,
                    "y": 840
                  }
                ],
                "shaped": true
              },
              "link-lpzf32": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 576
                },
                "to": {
                  "side": "e",
                  "at": 648
                },
                "corners": [
                  {
                    "x": 1448,
                    "y": 576
                  },
                  {
                    "x": 1448,
                    "y": 384
                  },
                  {
                    "x": 1456,
                    "y": 384
                  },
                  {
                    "x": 1456,
                    "y": 648
                  }
                ],
                "shaped": true
              },
              "link-divsjw": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 576
                },
                "to": {
                  "side": "w",
                  "at": 632
                },
                "corners": [
                  {
                    "x": 1212,
                    "y": 576
                  },
                  {
                    "x": 1212,
                    "y": 632
                  }
                ],
                "shaped": true
              },
              "link-zek5e4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 968
                },
                "to": {
                  "side": "w",
                  "at": 904
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 968
                  },
                  {
                    "x": 1208,
                    "y": 904
                  }
                ],
                "shaped": true
              },
              "link-ti64hr": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1312
                },
                "to": {
                  "side": "w",
                  "at": 1312
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 1312
                  },
                  {
                    "x": 1208,
                    "y": 1312
                  }
                ],
                "shaped": true
              },
              "link-6lfte0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1416
                },
                "to": {
                  "side": "w",
                  "at": 1408
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 1416
                  },
                  {
                    "x": 1208,
                    "y": 1408
                  }
                ],
                "shaped": true
              },
              "link-z1e6qw": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1512
                },
                "to": {
                  "side": "w",
                  "at": 1496
                },
                "corners": [
                  {
                    "x": 1207,
                    "y": 1512
                  },
                  {
                    "x": 1207,
                    "y": 1496
                  }
                ],
                "shaped": true
              },
              "link-30zk7m": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1600
                },
                "to": {
                  "side": "w",
                  "at": 1576
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 1600
                  },
                  {
                    "x": 1208,
                    "y": 1576
                  }
                ],
                "shaped": true
              },
              "link-h5gzja": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1704
                },
                "to": {
                  "side": "w",
                  "at": 1664
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 1704
                  },
                  {
                    "x": 1208,
                    "y": 1664
                  }
                ],
                "shaped": true
              },
              "link-kav7zb": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1800
                },
                "to": {
                  "side": "w",
                  "at": 1744
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 1800
                  },
                  {
                    "x": 1208,
                    "y": 1744
                  }
                ],
                "shaped": true
              },
              "link-23a8b3": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1888
                },
                "to": {
                  "side": "w",
                  "at": 1832
                },
                "corners": [
                  {
                    "x": 1207.0873127313837,
                    "y": 1888
                  },
                  {
                    "x": 1207.0873127313837,
                    "y": 1832
                  }
                ],
                "shaped": true
              },
              "link-opuew5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1992
                },
                "to": {
                  "side": "w",
                  "at": 1912
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 1992
                  },
                  {
                    "x": 1208,
                    "y": 1912
                  }
                ],
                "shaped": true
              },
              "link-g10yjv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 496
                },
                "to": {
                  "side": "w",
                  "at": 496
                },
                "shaped": true
              },
              "link-16ji6b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 496
                },
                "to": {
                  "side": "w",
                  "at": 1368
                },
                "corners": [
                  {
                    "x": 166.20000000000002,
                    "y": 496
                  },
                  {
                    "x": 166.20000000000002,
                    "y": 1368
                  }
                ],
                "shaped": true
              },
              "link-g247xa": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1368
                },
                "to": {
                  "side": "w",
                  "at": 1344
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 1368
                  },
                  {
                    "x": 624,
                    "y": 1344
                  }
                ],
                "shaped": true
              },
              "link-i4x039": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 504
                },
                "to": {
                  "side": "w",
                  "at": 568
                },
                "corners": [
                  {
                    "x": 632,
                    "y": 504
                  },
                  {
                    "x": 632,
                    "y": 568
                  }
                ],
                "shaped": true
              },
              "link-e5lgqz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 504
                },
                "to": {
                  "side": "w",
                  "at": 784
                },
                "corners": [
                  {
                    "x": 632,
                    "y": 504
                  },
                  {
                    "x": 632,
                    "y": 784
                  }
                ],
                "shaped": true
              },
              "link-xxrrga": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 640
                },
                "to": {
                  "side": "w",
                  "at": 504
                },
                "corners": [
                  {
                    "x": 423,
                    "y": 640
                  },
                  {
                    "x": 423,
                    "y": 504
                  }
                ],
                "shaped": true
              },
              "link-0anwsx": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 720
                },
                "to": {
                  "side": "w",
                  "at": 656
                },
                "corners": [
                  {
                    "x": 421,
                    "y": 720
                  },
                  {
                    "x": 421,
                    "y": 656
                  }
                ],
                "shaped": true
              },
              "link-4f5zun": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1232
                },
                "to": {
                  "side": "w",
                  "at": 24
                },
                "corners": [
                  {
                    "x": 458.63829125230797,
                    "y": 1232
                  },
                  {
                    "x": 458.63829125230797,
                    "y": 24
                  }
                ],
                "shaped": true
              },
              "link-wpzshp": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1200
                },
                "to": {
                  "side": "w",
                  "at": 1176
                },
                "corners": [
                  {
                    "x": 312,
                    "y": 1200
                  },
                  {
                    "x": 312,
                    "y": 1176
                  }
                ],
                "shaped": true
              },
              "link-fyxw5u": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1240
                },
                "to": {
                  "side": "w",
                  "at": 1168
                },
                "corners": [
                  {
                    "x": 814,
                    "y": 1240
                  },
                  {
                    "x": 814,
                    "y": 1168
                  }
                ],
                "shaped": true
              },
              "link-qxta5g": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1200
                },
                "to": {
                  "side": "w",
                  "at": 1360
                },
                "corners": [
                  {
                    "x": 312,
                    "y": 1200
                  },
                  {
                    "x": 312,
                    "y": 1360
                  }
                ],
                "shaped": true
              },
              "link-l2noi1": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1376
                },
                "to": {
                  "side": "w",
                  "at": 56
                },
                "corners": [
                  {
                    "x": 423,
                    "y": 1376
                  },
                  {
                    "x": 423,
                    "y": 56
                  }
                ],
                "shaped": true
              },
              "link-ixy85y": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1344
                },
                "to": {
                  "side": "w",
                  "at": 1208
                },
                "corners": [
                  {
                    "x": 400,
                    "y": 1344
                  },
                  {
                    "x": 400,
                    "y": 1208
                  }
                ],
                "shaped": true
              },
              "link-4fiyne": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1344
                },
                "to": {
                  "side": "w",
                  "at": 1344
                },
                "shaped": true
              },
              "link-fh2ugg": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1208
                },
                "to": {
                  "side": "w",
                  "at": 1616
                },
                "corners": [
                  {
                    "x": 626,
                    "y": 1208
                  },
                  {
                    "x": 626,
                    "y": 1616
                  }
                ],
                "shaped": true
              },
              "link-bgmlm2": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1210
                },
                "to": {
                  "side": "w",
                  "at": 476
                },
                "corners": [
                  {
                    "x": 626,
                    "y": 1210
                  },
                  {
                    "x": 626,
                    "y": 476
                  }
                ],
                "shaped": true
              },
              "link-6741w5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2499.3333333333335
                },
                "to": {
                  "side": "s",
                  "at": 760
                },
                "corners": [
                  {
                    "x": 192,
                    "y": 2499.3333333333335
                  },
                  {
                    "x": 192,
                    "y": 336
                  },
                  {
                    "x": 760,
                    "y": 336
                  }
                ],
                "shaped": true
              },
              "link-9xmrq1": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2469.6666666666665
                },
                "to": {
                  "side": "w",
                  "at": 1400
                },
                "corners": [
                  {
                    "x": 192,
                    "y": 2469.6666666666665
                  },
                  {
                    "x": 192,
                    "y": 1320
                  },
                  {
                    "x": 352,
                    "y": 1320
                  },
                  {
                    "x": 352,
                    "y": 1400
                  }
                ],
                "shaped": true
              },
              "link-rffu23": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2472
                },
                "to": {
                  "side": "w",
                  "at": 136
                },
                "corners": [
                  {
                    "x": 192,
                    "y": 2472
                  },
                  {
                    "x": 192,
                    "y": 136
                  }
                ],
                "shaped": true
              },
              "link-nzryos": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2472
                },
                "to": {
                  "side": "w",
                  "at": 304
                },
                "corners": [
                  {
                    "x": 192,
                    "y": 2472
                  },
                  {
                    "x": 192,
                    "y": 304
                  }
                ],
                "shaped": true
              },
              "link-o46tbc": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2832
                },
                "to": {
                  "side": "w",
                  "at": 2808
                },
                "corners": [
                  {
                    "x": 416,
                    "y": 2832
                  },
                  {
                    "x": 408,
                    "y": 2808
                  }
                ],
                "shaped": true
              },
              "link-2hroas": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2832
                },
                "to": {
                  "side": "w",
                  "at": 3176
                },
                "corners": [
                  {
                    "x": 416,
                    "y": 2832
                  },
                  {
                    "x": 410.51108715704714,
                    "y": 3176
                  }
                ],
                "shaped": true
              },
              "link-eer7b1": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2848
                },
                "to": {
                  "side": "w",
                  "at": 1984
                },
                "corners": [
                  {
                    "x": 1358.415502440505,
                    "y": 2848
                  },
                  {
                    "x": 1358.415502440505,
                    "y": 1984
                  }
                ],
                "shaped": true
              },
              "link-r1596e": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 3216
                },
                "to": {
                  "side": "w",
                  "at": 1992
                },
                "corners": [
                  {
                    "x": 1364.7367080287906,
                    "y": 3216
                  },
                  {
                    "x": 1364.7367080287906,
                    "y": 1992
                  }
                ],
                "shaped": true
              },
              "link-oit7bl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 3200
                },
                "to": {
                  "side": "w",
                  "at": 3248
                },
                "corners": [
                  {
                    "x": 424,
                    "y": 3200
                  },
                  {
                    "x": 424,
                    "y": 3248
                  }
                ],
                "shaped": true
              },
              "link-i4dgu4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 80
                },
                "to": {
                  "side": "w",
                  "at": 80
                },
                "corners": [
                  {
                    "x": 176,
                    "y": 80
                  },
                  {
                    "x": 176,
                    "y": 80
                  }
                ],
                "shaped": true
              },
              "link-tswm01": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -56
                },
                "to": {
                  "side": "w",
                  "at": -120
                },
                "corners": [
                  {
                    "x": 168,
                    "y": -56
                  },
                  {
                    "x": 168,
                    "y": -152
                  },
                  {
                    "x": 624,
                    "y": -152
                  },
                  {
                    "x": 624,
                    "y": -120
                  }
                ],
                "shaped": true
              },
              "link-a7woey": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -56
                },
                "to": {
                  "side": "w",
                  "at": 376
                },
                "corners": [
                  {
                    "x": 168,
                    "y": -56
                  },
                  {
                    "x": 168,
                    "y": -152
                  },
                  {
                    "x": 624,
                    "y": -152
                  },
                  {
                    "x": 624,
                    "y": 376
                  }
                ],
                "shaped": true
              },
              "link-eourn7": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -216
                },
                "to": {
                  "side": "w",
                  "at": -288
                },
                "corners": [
                  {
                    "x": 192,
                    "y": -216
                  },
                  {
                    "x": 168,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": -288
                  }
                ],
                "shaped": true
              },
              "link-6zd2ne": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -216
                },
                "to": {
                  "side": "e",
                  "at": 264
                },
                "corners": [
                  {
                    "x": 176,
                    "y": -216
                  },
                  {
                    "x": 176,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": 264
                  }
                ],
                "shaped": true
              },
              "link-bk2krz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -40
                },
                "to": {
                  "side": "w",
                  "at": -44
                },
                "corners": [
                  {
                    "x": 176,
                    "y": -40
                  },
                  {
                    "x": 176,
                    "y": -44
                  }
                ],
                "shaped": true
              },
              "link-27aaf1": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -216
                },
                "to": {
                  "side": "w",
                  "at": -216
                },
                "shaped": true
              },
              "link-dovfsp": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -216
                },
                "to": {
                  "side": "w",
                  "at": 1558
                },
                "corners": [
                  {
                    "x": 192,
                    "y": -216
                  },
                  {
                    "x": 176,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": 264
                  },
                  {
                    "x": 352,
                    "y": 264
                  },
                  {
                    "x": 352,
                    "y": 1558
                  }
                ],
                "shaped": true
              },
              "link-1v6pjz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -216
                },
                "to": {
                  "side": "w",
                  "at": 2024
                },
                "corners": [
                  {
                    "x": 176,
                    "y": -216
                  },
                  {
                    "x": 176,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": 264
                  },
                  {
                    "x": 352,
                    "y": 264
                  },
                  {
                    "x": 352,
                    "y": 2024
                  }
                ],
                "shaped": true
              },
              "link-7iovvb": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -216
                },
                "to": {
                  "side": "w",
                  "at": -128
                },
                "corners": [
                  {
                    "x": 186,
                    "y": -216
                  },
                  {
                    "x": 186,
                    "y": -128
                  }
                ],
                "shaped": true
              },
              "link-lsrrui": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -240
                },
                "to": {
                  "side": "w",
                  "at": 592
                },
                "corners": [
                  {
                    "x": 176,
                    "y": -240
                  },
                  {
                    "x": 176,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": -320
                  },
                  {
                    "x": 680,
                    "y": 272
                  },
                  {
                    "x": 352,
                    "y": 272
                  },
                  {
                    "x": 352,
                    "y": 592
                  }
                ],
                "shaped": true
              },
              "link-kw5w0p": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 3208
                },
                "to": {
                  "side": "w",
                  "at": 3208
                },
                "shaped": true
              },
              "link-rl31oj": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2488
                },
                "to": {
                  "side": "w",
                  "at": -264
                },
                "corners": [
                  {
                    "x": 200,
                    "y": 2488
                  },
                  {
                    "x": 200,
                    "y": 216
                  },
                  {
                    "x": 632,
                    "y": 216
                  },
                  {
                    "x": 632,
                    "y": -264
                  }
                ],
                "shaped": true
              },
              "link-kg5h0u": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2488
                },
                "to": {
                  "side": "w",
                  "at": 2080
                },
                "corners": [
                  {
                    "x": 192,
                    "y": 2488
                  },
                  {
                    "x": 192,
                    "y": 2080
                  }
                ],
                "shaped": true
              },
              "link-boz76u": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2488
                },
                "to": {
                  "side": "w",
                  "at": -176
                },
                "corners": [
                  {
                    "x": 208,
                    "y": 2488
                  },
                  {
                    "x": 208,
                    "y": 224
                  },
                  {
                    "x": 624,
                    "y": 224
                  },
                  {
                    "x": 624,
                    "y": 32
                  },
                  {
                    "x": 128,
                    "y": 32
                  },
                  {
                    "x": 128,
                    "y": -176
                  }
                ],
                "shaped": true
              },
              "link-teoj9o": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2488
                },
                "to": {
                  "side": "w",
                  "at": -72
                },
                "corners": [
                  {
                    "x": 208,
                    "y": 2488
                  },
                  {
                    "x": 208,
                    "y": 216
                  },
                  {
                    "x": 624,
                    "y": 216
                  },
                  {
                    "x": 624,
                    "y": 24
                  },
                  {
                    "x": 128,
                    "y": 24
                  },
                  {
                    "x": 128,
                    "y": -72
                  }
                ],
                "shaped": true
              },
              "link-ekyjpd": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1520
                },
                "to": {
                  "side": "w",
                  "at": -240
                },
                "corners": [
                  {
                    "x": 224,
                    "y": 1520
                  },
                  {
                    "x": 224,
                    "y": 232
                  },
                  {
                    "x": 648,
                    "y": 232
                  },
                  {
                    "x": 648,
                    "y": -240
                  }
                ],
                "shaped": true
              },
              "link-8p4nu9": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1520
                },
                "to": {
                  "side": "w",
                  "at": 1654
                },
                "corners": [
                  {
                    "x": 224,
                    "y": 1520
                  },
                  {
                    "x": 224,
                    "y": 1654
                  }
                ],
                "shaped": true
              },
              "link-nbcdyl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1520
                },
                "to": {
                  "side": "w",
                  "at": 2064
                },
                "corners": [
                  {
                    "x": 224,
                    "y": 1520
                  },
                  {
                    "x": 224,
                    "y": 2064
                  }
                ],
                "shaped": true
              },
              "link-l4xuih": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1400
                },
                "to": {
                  "side": "w",
                  "at": -216
                },
                "corners": [
                  {
                    "x": 240,
                    "y": 1400
                  },
                  {
                    "x": 240,
                    "y": 248
                  },
                  {
                    "x": 664,
                    "y": 248
                  },
                  {
                    "x": 664,
                    "y": -216
                  }
                ],
                "shaped": true
              },
              "link-5vwwwe": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1400
                },
                "to": {
                  "side": "w",
                  "at": 1608
                },
                "corners": [
                  {
                    "x": 240,
                    "y": 1400
                  },
                  {
                    "x": 240,
                    "y": 1608
                  }
                ],
                "shaped": true
              },
              "link-yfmv2o": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1400
                },
                "to": {
                  "side": "w",
                  "at": 2048
                },
                "corners": [
                  {
                    "x": 250.1746254627672,
                    "y": 1400
                  },
                  {
                    "x": 250.1746254627672,
                    "y": 2048
                  }
                ],
                "shaped": true
              },
              "link-m0g92g": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 512
                },
                "to": {
                  "side": "w",
                  "at": 2032
                },
                "corners": [
                  {
                    "x": 296,
                    "y": 512
                  },
                  {
                    "x": 296,
                    "y": 2032
                  }
                ],
                "shaped": true
              },
              "link-v59zl4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 512
                },
                "to": {
                  "side": "w",
                  "at": 616
                },
                "corners": [
                  {
                    "x": 296,
                    "y": 512
                  },
                  {
                    "x": 296,
                    "y": 616
                  }
                ],
                "shaped": true
              },
              "link-2c1ppz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 742
                },
                "to": {
                  "side": "w",
                  "at": 742
                },
                "shaped": true
              },
              "link-j4ago5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 672
                },
                "to": {
                  "side": "w",
                  "at": 672
                },
                "shaped": true
              },
              "link-qwpp7o": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2848
                },
                "to": {
                  "side": "w",
                  "at": 2848
                },
                "shaped": true
              },
              "link-vrr2f0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2848
                },
                "to": {
                  "side": "w",
                  "at": 3176
                },
                "corners": [
                  {
                    "x": 320,
                    "y": 2848
                  },
                  {
                    "x": 320,
                    "y": 3176
                  }
                ],
                "shaped": true
              },
              "link-x79w7v": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2848
                },
                "to": {
                  "side": "w",
                  "at": 2744
                },
                "corners": [
                  {
                    "x": 320,
                    "y": 2848
                  },
                  {
                    "x": 320,
                    "y": 2744
                  }
                ],
                "shaped": true
              },
              "link-o8deg6": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": -328
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -328
                  }
                ],
                "shaped": true
              },
              "link-dmyh01": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 1192
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": 1192
                  }
                ],
                "shaped": true
              },
              "link-4v8f9g": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 352
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": 352
                  }
                ],
                "shaped": true
              },
              "link-7b7p3n": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 448
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": 448
                  }
                ],
                "shaped": true
              },
              "link-ukkcxp": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 1400
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": 1400
                  }
                ],
                "shaped": true
              },
              "link-yvuwbc": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 1592
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": 1592
                  }
                ],
                "shaped": true
              },
              "link-g2kqxv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 960
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": 960
                  }
                ],
                "shaped": true
              },
              "link-5iz31d": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 1232
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": 1232
                  }
                ],
                "shaped": true
              },
              "link-j1066w": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 1072
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": 1072
                  }
                ],
                "shaped": true
              },
              "link-f72hi1": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -256
                },
                "to": {
                  "side": "w",
                  "at": 656
                },
                "corners": [
                  {
                    "x": 952,
                    "y": -256
                  },
                  {
                    "x": 952,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": -40
                  },
                  {
                    "x": 720,
                    "y": 656
                  }
                ],
                "shaped": true
              },
              "link-yzzy1g": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 1306
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 1306
                  }
                ],
                "shaped": true
              },
              "link-ti7wdp": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 1248
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 1248
                  }
                ],
                "shaped": true
              },
              "link-zm090s": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 1744
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 1744
                  }
                ],
                "shaped": true
              },
              "link-n7i1v5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 2312
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 2312
                  }
                ],
                "shaped": true
              },
              "link-zclrw7": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 1328
                },
                "corners": [
                  {
                    "x": 632,
                    "y": 2024
                  },
                  {
                    "x": 632,
                    "y": 1328
                  }
                ],
                "shaped": true
              },
              "link-t5rs95": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 376
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 376
                  }
                ],
                "shaped": true
              },
              "link-xu787q": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 1696
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 1696
                  }
                ],
                "shaped": true
              },
              "link-krfczy": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 472
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 472
                  }
                ],
                "shaped": true
              },
              "link-rmf5yu": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 1424
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 1424
                  }
                ],
                "shaped": true
              },
              "link-vew0ua": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 1264
                },
                "corners": [
                  {
                    "x": 632,
                    "y": 2024
                  },
                  {
                    "x": 632,
                    "y": 1264
                  }
                ],
                "shaped": true
              },
              "link-x6wmur": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 1608
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 1608
                  }
                ],
                "shaped": true
              },
              "link-xl0dw0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 1088
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 1088
                  }
                ],
                "shaped": true
              },
              "link-p2bns8": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 672
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 672
                  }
                ],
                "shaped": true
              },
              "link-jcltmo": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 976
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 976
                  }
                ],
                "shaped": true
              },
              "link-9oo8oy": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 1856
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 1856
                  }
                ],
                "shaped": true
              },
              "link-xbdt1b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2024
                },
                "to": {
                  "side": "w",
                  "at": 1920
                },
                "corners": [
                  {
                    "x": 624,
                    "y": 2024
                  },
                  {
                    "x": 624,
                    "y": 1920
                  }
                ],
                "shaped": true
              },
              "link-tatxen": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -240
                },
                "to": {
                  "side": "w",
                  "at": -200
                },
                "corners": [
                  {
                    "x": 383,
                    "y": -240
                  },
                  {
                    "x": 383,
                    "y": -200
                  }
                ],
                "shaped": true
              },
              "link-dfp2oi": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 368
                },
                "corners": [
                  {
                    "x": 680,
                    "y": -72
                  },
                  {
                    "x": 680,
                    "y": 368
                  }
                ],
                "shaped": true
              },
              "link-ibmvng": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": -72
                },
                "shaped": true
              },
              "link-jmclnl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 1352
                },
                "corners": [
                  {
                    "x": 698.4843164335215,
                    "y": -72
                  },
                  {
                    "x": 698.4843164335215,
                    "y": 1352
                  }
                ],
                "shaped": true
              },
              "link-kenv2l": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 336
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 336
                  }
                ],
                "shaped": true
              },
              "link-38y4g7": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 1688
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 1688
                  }
                ],
                "shaped": true
              },
              "link-odhecz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 496
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 496
                  }
                ],
                "shaped": true
              },
              "link-22b6n4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 1624
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 1624
                  }
                ],
                "shaped": true
              },
              "link-5gtme4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 1112
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 1112
                  }
                ],
                "shaped": true
              },
              "link-ze4tcv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 688
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 688
                  }
                ],
                "shaped": true
              },
              "link-ie3uuu": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 1008
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 1008
                  }
                ],
                "shaped": true
              },
              "link-itxnkj": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 1824
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 1824
                  }
                ],
                "shaped": true
              },
              "link-duz3f5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 768
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 768
                  }
                ],
                "shaped": true
              },
              "link-sxrpza": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 856
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 856
                  }
                ],
                "shaped": true
              },
              "link-7hg1ni": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 2000
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 2000
                  }
                ],
                "shaped": true
              },
              "link-3mnmkn": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 2096
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 2048
                  },
                  {
                    "x": 904,
                    "y": 2048
                  },
                  {
                    "x": 904,
                    "y": 2096
                  }
                ],
                "shaped": true
              },
              "link-fqddt0": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": -288
                },
                "corners": [
                  {
                    "x": 984,
                    "y": -72
                  },
                  {
                    "x": 984,
                    "y": -288
                  }
                ],
                "shaped": true
              },
              "link-29mtc6": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": -184
                },
                "corners": [
                  {
                    "x": 984,
                    "y": -72
                  },
                  {
                    "x": 984,
                    "y": -184
                  }
                ],
                "shaped": true
              },
              "link-ma5xzi": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -72
                },
                "to": {
                  "side": "w",
                  "at": 1496
                },
                "corners": [
                  {
                    "x": 696,
                    "y": -72
                  },
                  {
                    "x": 696,
                    "y": 1496
                  }
                ],
                "shaped": true
              },
              "link-g15t8b": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 632
                },
                "to": {
                  "side": "w",
                  "at": 624
                },
                "corners": [
                  {
                    "x": 1256,
                    "y": 632
                  },
                  {
                    "x": 1256,
                    "y": 624
                  }
                ],
                "shaped": true
              },
              "link-b43hnk": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 3216
                },
                "to": {
                  "side": "w",
                  "at": 392
                },
                "corners": [
                  {
                    "x": 672,
                    "y": 3216
                  },
                  {
                    "x": 672,
                    "y": 392
                  }
                ],
                "shaped": true
              },
              "link-ogs3wv": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 400
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 400
                  }
                ],
                "shaped": true
              },
              "link-x33vkh": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 1840
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 1840
                  }
                ],
                "shaped": true
              },
              "link-hg71hl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 2144
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 2144
                  }
                ],
                "shaped": true
              },
              "link-p7y1uo": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 1008
                },
                "corners": [
                  {
                    "x": 448,
                    "y": 1616
                  },
                  {
                    "x": 448,
                    "y": 1008
                  }
                ],
                "shaped": true
              },
              "link-m45tqx": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 2280
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 2280
                  }
                ],
                "shaped": true
              },
              "link-tsmn2g": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 992
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 992
                  }
                ],
                "shaped": true
              },
              "link-7s9ijl": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1616
                },
                "to": {
                  "side": "w",
                  "at": 1944
                },
                "corners": [
                  {
                    "x": 608,
                    "y": 1616
                  },
                  {
                    "x": 608,
                    "y": 1944
                  }
                ],
                "shaped": true
              },
              "link-8krkbh": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 632
                },
                "to": {
                  "side": "w",
                  "at": 784
                },
                "corners": [
                  {
                    "x": 648,
                    "y": 632
                  },
                  {
                    "x": 648,
                    "y": 784
                  }
                ],
                "shaped": true
              },
              "link-lydzcx": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2848
                },
                "to": {
                  "side": "w",
                  "at": 440
                },
                "corners": [
                  {
                    "x": 592,
                    "y": 2848
                  },
                  {
                    "x": 592,
                    "y": 440
                  }
                ],
                "shaped": true
              },
              "link-v6ol1o": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 3216
                },
                "to": {
                  "side": "w",
                  "at": 3216
                },
                "shaped": true
              },
              "link-w4iqqh": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2848
                },
                "to": {
                  "side": "w",
                  "at": 2848
                },
                "shaped": true
              },
              "link-7059xf": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 372
                },
                "to": {
                  "side": "w",
                  "at": 372
                },
                "shaped": true
              },
              "link-1thx0x": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 472
                },
                "to": {
                  "side": "w",
                  "at": 464
                },
                "corners": [
                  {
                    "x": 1212,
                    "y": 472
                  },
                  {
                    "x": 1212,
                    "y": 464
                  }
                ],
                "shaped": true
              },
              "link-vo0p7q": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1432
                },
                "to": {
                  "side": "w",
                  "at": 1280
                },
                "corners": [
                  {
                    "x": 1264,
                    "y": 1432
                  },
                  {
                    "x": 1264,
                    "y": 1352
                  },
                  {
                    "x": 1200,
                    "y": 1352
                  },
                  {
                    "x": 1200,
                    "y": 1280
                  }
                ],
                "shaped": true
              },
              "link-zf0tzu": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1624
                },
                "to": {
                  "side": "w",
                  "at": 1632
                },
                "corners": [
                  {
                    "x": 1256,
                    "y": 1624
                  },
                  {
                    "x": 1256,
                    "y": 1632
                  }
                ],
                "shaped": true
              },
              "link-9no9aa": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 992
                },
                "to": {
                  "side": "w",
                  "at": 984
                },
                "corners": [
                  {
                    "x": 1336,
                    "y": 992
                  },
                  {
                    "x": 1336,
                    "y": 984
                  }
                ],
                "shaped": true
              },
              "link-ubhl7c": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1248
                },
                "to": {
                  "side": "w",
                  "at": 1240
                },
                "corners": [
                  {
                    "x": 1368,
                    "y": 1248
                  },
                  {
                    "x": 1368,
                    "y": 1240
                  }
                ],
                "shaped": true
              },
              "link-r9kc53": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1088
                },
                "to": {
                  "side": "w",
                  "at": 1088
                },
                "shaped": true
              },
              "link-l13m3w": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 688
                },
                "to": {
                  "side": "w",
                  "at": 1056
                },
                "corners": [
                  {
                    "x": 1208,
                    "y": 688
                  },
                  {
                    "x": 1208,
                    "y": 1056
                  }
                ],
                "shaped": true
              },
              "link-e3yhq5": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1784
                },
                "to": {
                  "side": "w",
                  "at": 1784
                },
                "shaped": true
              },
              "link-luahp7": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1728
                },
                "to": {
                  "side": "w",
                  "at": 1720
                },
                "corners": [
                  {
                    "x": 1255,
                    "y": 1728
                  },
                  {
                    "x": 1255,
                    "y": 1720
                  }
                ],
                "shaped": true
              },
              "link-4oso62": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1848
                },
                "to": {
                  "side": "w",
                  "at": 1848
                },
                "shaped": true
              },
              "link-7gvkjq": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1936
                },
                "to": {
                  "side": "w",
                  "at": 1936
                },
                "shaped": true
              },
              "link-onyw92": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -240
                },
                "to": {
                  "side": "w",
                  "at": 1712
                },
                "corners": [
                  {
                    "x": 960,
                    "y": -240
                  },
                  {
                    "x": 960,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": -40
                  },
                  {
                    "x": 712,
                    "y": 1712
                  }
                ],
                "shaped": true
              },
              "link-7zb4th": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 800
                },
                "to": {
                  "side": "w",
                  "at": 800
                },
                "shaped": true
              },
              "link-z2bgsz": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 888
                },
                "to": {
                  "side": "w",
                  "at": 888
                },
                "shaped": true
              },
              "link-kgoa15": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2036
                },
                "to": {
                  "side": "w",
                  "at": 2036
                },
                "shaped": true
              },
              "link-99j8q4": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2128
                },
                "to": {
                  "side": "w",
                  "at": 2128
                },
                "shaped": true
              },
              "link-1nmwtw": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -160
                },
                "to": {
                  "side": "w",
                  "at": -152
                },
                "corners": [
                  {
                    "x": 1212,
                    "y": -160
                  },
                  {
                    "x": 1212,
                    "y": -152
                  }
                ],
                "shaped": true
              },
              "link-9yl48q": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": -264
                },
                "to": {
                  "side": "w",
                  "at": -264
                },
                "shaped": true
              },
              "link-b2vpzi": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 1536
                },
                "to": {
                  "side": "w",
                  "at": 1536
                },
                "shaped": true
              },
              "link-k8mb94": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2144
                },
                "to": {
                  "side": "w",
                  "at": 2184
                },
                "corners": [
                  {
                    "x": 896,
                    "y": 2144
                  },
                  {
                    "x": 896,
                    "y": 2184
                  }
                ],
                "shaped": true
              },
              "link-3v2j77": {
                "x": 0,
                "y": 0,
                "from": {
                  "side": "e",
                  "at": 2248
                },
                "to": {
                  "side": "w",
                  "at": 2240
                },
                "corners": [
                  {
                    "x": 1256,
                    "y": 2248
                  },
                  {
                    "x": 1256,
                    "y": 2240
                  }
                ],
                "shaped": true
              }
            },
            "strokes": {
              "link-4g1sss": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-wnc0f0": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-37b1wf": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-yahvvt": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-5asz6z": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-9iebh7": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-6ktwsp": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9sb6zn": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-xq0178": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-tegqo0": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-x79vps": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-kgp9x4": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-riudpm": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-hvnced": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-mxtdgs": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-7p48cm": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7v9lvt": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-obnbzi": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-vkesx3": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-zwgsvv": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-gjuyjz": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-dty6om": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-cqvdbr": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-culm1b": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-k1h4w9": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-0p89qv": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-wn9q09": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-x1nxo3": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-5h8bjq": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-3izp5u": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-d3huvj": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-340zuy": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-9lk44h": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-od2b2b": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-q7sf8i": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-0h4vvf": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-2ldy4o": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-hj2s8p": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-05d6le": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9foyzf": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-dgw28d": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-en29cx": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-91yn8m": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-8tfp45": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-cteamz": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9fdrm8": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9i89k2": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-mu0esj": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-9h2d26": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-xwzexi": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-o0k5nm": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-k3e0gg": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-uywc9z": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-ymhuee": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-f1mxto": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-22q8wt": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-y7po1f": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-5gll1t": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-dcupf0": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-dkljq5": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-ubl420": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-zds0ly": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-lpzf32": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-divsjw": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-zek5e4": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-ti64hr": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-6lfte0": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-z1e6qw": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-30zk7m": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-h5gzja": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-kav7zb": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-23a8b3": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-opuew5": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-g10yjv": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-16ji6b": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-g247xa": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-i4x039": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-e5lgqz": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-xxrrga": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-0anwsx": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-4f5zun": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-wpzshp": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-fyxw5u": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-qxta5g": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-l2noi1": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-ixy85y": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-4fiyne": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-fh2ugg": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-bgmlm2": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-6741w5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9xmrq1": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-rffu23": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-nzryos": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-o46tbc": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-2hroas": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-eer7b1": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-r1596e": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-oit7bl": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-i4dgu4": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-tswm01": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-a7woey": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-eourn7": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-6zd2ne": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-bk2krz": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-27aaf1": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-dovfsp": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-1v6pjz": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7iovvb": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-lsrrui": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-kw5w0p": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-rl31oj": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-kg5h0u": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-boz76u": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-teoj9o": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ekyjpd": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-8p4nu9": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-nbcdyl": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-l4xuih": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-5vwwwe": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-yfmv2o": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-m0g92g": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-v59zl4": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-2c1ppz": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-j4ago5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-qwpp7o": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-vrr2f0": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-x79w7v": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-o8deg6": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-dmyh01": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-4v8f9g": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-7b7p3n": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-ukkcxp": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-yvuwbc": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-g2kqxv": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-5iz31d": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-j1066w": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-f72hi1": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-yzzy1g": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ti7wdp": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-zm090s": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-n7i1v5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-zclrw7": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-t5rs95": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-xu787q": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-krfczy": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-rmf5yu": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-vew0ua": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-x6wmur": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-xl0dw0": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-p2bns8": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-jcltmo": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-9oo8oy": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-xbdt1b": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-tatxen": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-dfp2oi": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ibmvng": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-jmclnl": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-kenv2l": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-38y4g7": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-odhecz": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-22b6n4": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-5gtme4": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ze4tcv": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ie3uuu": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-itxnkj": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-duz3f5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-sxrpza": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7hg1ni": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-3mnmkn": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-fqddt0": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-29mtc6": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ma5xzi": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-g15t8b": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-b43hnk": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-ogs3wv": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-x33vkh": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-hg71hl": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-p7y1uo": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-m45tqx": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-tsmn2g": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7s9ijl": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-8krkbh": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-v6ol1o": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-lydzcx": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-w4iqqh": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-7059xf": {
                "color": "#e37400",
                "dash": ""
              },
              "link-1thx0x": {
                "color": "#e37400",
                "dash": ""
              },
              "link-vo0p7q": {
                "color": "#e37400",
                "dash": ""
              },
              "link-zf0tzu": {
                "color": "#e37400",
                "dash": ""
              },
              "link-9no9aa": {
                "color": "#e37400",
                "dash": ""
              },
              "link-ubhl7c": {
                "color": "#e37400",
                "dash": ""
              },
              "link-r9kc53": {
                "color": "#e37400",
                "dash": ""
              },
              "link-l13m3w": {
                "color": "#e37400",
                "dash": ""
              },
              "link-e3yhq5": {
                "color": "#00b0f0",
                "dash": ""
              },
              "link-luahp7": {
                "color": "#e37400",
                "dash": ""
              },
              "link-4oso62": {
                "color": "#e37400",
                "dash": ""
              },
              "link-7gvkjq": {
                "color": "#e37400",
                "dash": ""
              },
              "link-onyw92": {
                "color": "#00ff00",
                "dash": ""
              },
              "link-7zb4th": {
                "color": "#e37400",
                "dash": ""
              },
              "link-z2bgsz": {
                "color": "#e37400",
                "dash": ""
              },
              "link-kgoa15": {
                "color": "#e37400",
                "dash": ""
              },
              "link-99j8q4": {
                "color": "#e37400",
                "dash": ""
              },
              "link-1nmwtw": {
                "color": "#e37400",
                "dash": ""
              },
              "link-9yl48q": {
                "color": "#e37400",
                "dash": ""
              },
              "link-b2vpzi": {
                "color": "#e37400",
                "dash": ""
              },
              "link-k8mb94": {
                "color": "#e37400",
                "dash": ""
              },
              "link-3v2j77": {
                "color": "#e37400",
                "dash": ""
              }
            },
            "links": [
              {
                "id": "link-eourn7",
                "from": "mark-30bpoz",
                "to": "mark-7kncot",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-27aaf1",
                "from": "mark-30bpoz",
                "to": "mark-nyn77s",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-dovfsp",
                "from": "mark-30bpoz",
                "to": "mark-fh4dru",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-1v6pjz",
                "from": "mark-30bpoz",
                "to": "mark-jpxwmi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7iovvb",
                "from": "mark-30bpoz",
                "to": "mark-a0dkqu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-lsrrui",
                "from": "mark-30bpoz",
                "to": "mark-7q73pi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-kw5w0p",
                "from": "mark-c4u8nv",
                "to": "mark-75pud2",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-rl31oj",
                "from": "mark-d1ln2i",
                "to": "mark-7kncot",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-kg5h0u",
                "from": "mark-d1ln2i",
                "to": "mark-jpxwmi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-boz76u",
                "from": "mark-d1ln2i",
                "to": "mark-nyn77s",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-teoj9o",
                "from": "mark-d1ln2i",
                "to": "mark-a0dkqu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ekyjpd",
                "from": "mark-1npe1a",
                "to": "mark-7kncot",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-8p4nu9",
                "from": "mark-1npe1a",
                "to": "mark-fh4dru",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-nbcdyl",
                "from": "mark-1npe1a",
                "to": "mark-jpxwmi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-l4xuih",
                "from": "mark-vfxhlz",
                "to": "mark-7kncot",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5vwwwe",
                "from": "mark-vfxhlz",
                "to": "mark-fh4dru",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-yfmv2o",
                "from": "mark-vfxhlz",
                "to": "mark-jpxwmi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-m0g92g",
                "from": "mark-03zoko",
                "to": "mark-jpxwmi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-v59zl4",
                "from": "mark-03zoko",
                "to": "mark-7q73pi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-2c1ppz",
                "from": "mark-y9jm13",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-j4ago5",
                "from": "mark-8pxrtl",
                "to": "mark-7q73pi",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-qwpp7o",
                "from": "mark-x5ra7x",
                "to": "mark-4qp68x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vrr2f0",
                "from": "mark-x5ra7x",
                "to": "mark-75pud2",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-x79w7v",
                "from": "mark-x5ra7x",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-o8deg6",
                "from": "mark-7kncot",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-4v8f9g",
                "from": "mark-uzo7er",
                "to": "mark-1m1clu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7b7p3n",
                "from": "mark-uzo7er",
                "to": "mark-xz21nc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ukkcxp",
                "from": "mark-uzo7er",
                "to": "mark-a1ftbz",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-yvuwbc",
                "from": "mark-uzo7er",
                "to": "mark-41dhia",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-g2kqxv",
                "from": "mark-uzo7er",
                "to": "mark-oxu5wo",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5iz31d",
                "from": "mark-uzo7er",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-j1066w",
                "from": "mark-uzo7er",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-f72hi1",
                "from": "mark-uzo7er",
                "to": "mark-e8ob1x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-yzzy1g",
                "from": "mark-fh4dru",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ti7wdp",
                "from": "mark-fh4dru",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-zm090s",
                "from": "mark-fh4dru",
                "to": "mark-edi5w9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-n7i1v5",
                "from": "mark-jpxwmi",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-t5rs95",
                "from": "mark-jpxwmi",
                "to": "mark-1m1clu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-xu787q",
                "from": "mark-jpxwmi",
                "to": "mark-rbbmpy",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-krfczy",
                "from": "mark-jpxwmi",
                "to": "mark-xz21nc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-rmf5yu",
                "from": "mark-jpxwmi",
                "to": "mark-a1ftbz",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vew0ua",
                "from": "mark-jpxwmi",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-x6wmur",
                "from": "mark-jpxwmi",
                "to": "mark-41dhia",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-xl0dw0",
                "from": "mark-jpxwmi",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-p2bns8",
                "from": "mark-jpxwmi",
                "to": "mark-e8ob1x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-jcltmo",
                "from": "mark-jpxwmi",
                "to": "mark-oxu5wo",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9oo8oy",
                "from": "mark-jpxwmi",
                "to": "mark-hafcui",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-xbdt1b",
                "from": "mark-jpxwmi",
                "to": "mark-zefsmp",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-tatxen",
                "from": "mark-nyn77s",
                "to": "mark-7kncot",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ibmvng",
                "from": "mark-a0dkqu",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-kenv2l",
                "from": "mark-a0dkqu",
                "to": "mark-1m1clu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-38y4g7",
                "from": "mark-a0dkqu",
                "to": "mark-rbbmpy",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-odhecz",
                "from": "mark-a0dkqu",
                "to": "mark-xz21nc",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-22b6n4",
                "from": "mark-a0dkqu",
                "to": "mark-41dhia",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-5gtme4",
                "from": "mark-a0dkqu",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ze4tcv",
                "from": "mark-a0dkqu",
                "to": "mark-e8ob1x",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ie3uuu",
                "from": "mark-a0dkqu",
                "to": "mark-oxu5wo",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-itxnkj",
                "from": "mark-a0dkqu",
                "to": "mark-hafcui",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-duz3f5",
                "from": "mark-a0dkqu",
                "to": "mark-y4io9v",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-sxrpza",
                "from": "mark-a0dkqu",
                "to": "mark-udcx7g",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7hg1ni",
                "from": "mark-a0dkqu",
                "to": "mark-dkk8y7",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-3mnmkn",
                "from": "mark-a0dkqu",
                "to": "mark-3rdq27",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-fqddt0",
                "from": "mark-a0dkqu",
                "to": "mark-83mxzl",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-29mtc6",
                "from": "mark-a0dkqu",
                "to": "mark-usdodf",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ma5xzi",
                "from": "mark-a0dkqu",
                "to": "mark-2lnlma",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-g15t8b",
                "from": "mark-7q73pi",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ogs3wv",
                "from": "mark-fh4dru",
                "to": "mark-1m1clu",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-x33vkh",
                "from": "mark-fh4dru",
                "to": "mark-hafcui",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-hg71hl",
                "from": "mark-fh4dru",
                "to": "mark-9vza51",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-m45tqx",
                "from": "mark-fh4dru",
                "to": "mark-x04xoa",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-tsmn2g",
                "from": "mark-fh4dru",
                "to": "mark-oxu5wo",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7s9ijl",
                "from": "mark-fh4dru",
                "to": "mark-zefsmp",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-8krkbh",
                "from": "mark-7q73pi",
                "to": "mark-y4io9v",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-v6ol1o",
                "from": "mark-75pud2",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-w4iqqh",
                "from": "mark-4qp68x",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7059xf",
                "from": "mark-1m1clu",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-1thx0x",
                "from": "mark-xz21nc",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-vo0p7q",
                "from": "mark-a1ftbz",
                "to": "mark-a45qkn",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-zf0tzu",
                "from": "mark-41dhia",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9no9aa",
                "from": "mark-oxu5wo",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-ubhl7c",
                "from": "mark-a45qkn",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-r9kc53",
                "from": "mark-efy1ah",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-l13m3w",
                "from": "mark-e8ob1x",
                "to": "mark-efy1ah",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-e3yhq5",
                "from": "mark-edi5w9",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-luahp7",
                "from": "mark-rbbmpy",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-4oso62",
                "from": "mark-hafcui",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7gvkjq",
                "from": "mark-zefsmp",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-onyw92",
                "from": "mark-7kncot",
                "to": "mark-rbbmpy",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-7zb4th",
                "from": "mark-y4io9v",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-z2bgsz",
                "from": "mark-udcx7g",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-kgoa15",
                "from": "mark-dkk8y7",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-99j8q4",
                "from": "mark-3rdq27",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-1nmwtw",
                "from": "mark-usdodf",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-9yl48q",
                "from": "mark-83mxzl",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-b2vpzi",
                "from": "mark-2lnlma",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-k8mb94",
                "from": "mark-9vza51",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              },
              {
                "id": "link-3v2j77",
                "from": "mark-x04xoa",
                "to": "mark-oy58s9",
                "kind": "material",
                "label": ""
              }
            ],
            "stack": {
              "back": [
                "mark-bs1d9e",
                "mark-x5ra7x",
                "mark-8pxrtl",
                "mark-y9jm13",
                "mark-03zoko",
                "mark-vfxhlz",
                "mark-1npe1a",
                "mark-d1ln2i",
                "mark-c4u8nv",
                "mark-30bpoz"
              ],
              "front": [
                "mark-4w4zv7"
              ]
            },
            "icons": {},
            "poses": {},
            "fixed": {
              "mark-kb2xru": true,
              "mark-qmabya": true,
              "mark-q3ebrq": true,
              "mark-jr6acp": true,
              "mark-hslevg": true,
              "mark-bs1d9e": true
            },
            "canvas": {
              "x": -184,
              "y": -648,
              "width": 2984,
              "height": 4624
            }
          },
          "versions": []
        }
      ]
    }
  ],
  "openFolderId": "folder-2dnuot",
  "openMifaId": "mifa-de7yhq"
};

export function publishedLibrary(): Archive {
  const parsed = parseArchive(JSON.parse(JSON.stringify(PUBLISHED_ARCHIVE)));
  if (!parsed) throw new Error("Published library is not a valid archive");
  return parsed;
}

/** Bump a sheet when the copy already saved in a browser should be replaced once. */
const SHIPPED_REVISION: Record<string, number> = {
  "mifa-ga-melfi": 7,
  "mifa-table-layout": 1,
  "mifa-stephan": 4,
  "mifa-2026-12-ga": 1,
};

export const SHIPPED_KEY = "mifa.shipped.v1";

export function readShippedRevisions(raw: string | null): Record<string, number> {
  try {
    const parsed = JSON.parse(raw || "{}") as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, number] => typeof entry[1] === "number"));
  } catch {
    return {};
  }
}

/** Replace a shipped sheet once, then leave later edits in this browser alone. */
export function applyShippedUpdates(stored: Archive, seen: Record<string, number>): { archive: Archive; seen: Record<string, number> } {
  const published = publishedLibrary();
  const byId = new Map(published.folders.flatMap((folder) => folder.mifas.map((mifa) => [mifa.id, mifa] as const)));
  const nextSeen = { ...seen };
  let changed = false;
  let folders = mapFolders(stored.folders, (folder) => {
    let folderChanged = false;
    const mifas = folder.mifas.map((mifa) => {
      const revision = SHIPPED_REVISION[mifa.id];
      const shipped = byId.get(mifa.id);
      if (!revision || !shipped || (nextSeen[mifa.id] ?? 0) >= revision) return mifa;
      nextSeen[mifa.id] = revision;
      if (JSON.stringify(mifa.document) === JSON.stringify(shipped.document)) return mifa;
      folderChanged = true;
      changed = true;
      return { ...mifa, document: shipped.document };
    });
    return folderChanged ? { ...folder, mifas } : folder;
  });
  folders = mapFolders(folders, (folder) => {
    const source = published.folders.find((item) => item.id === folder.id);
    if (!source || source.name === folder.name) return folder;
    const due = source.mifas.some((mifa) => {
      const revision = SHIPPED_REVISION[mifa.id];
      return revision !== undefined && (seen[mifa.id] ?? 0) < revision;
    });
    if (!due) return folder;
    changed = true;
    return { ...folder, name: source.name };
  });
  for (const [id, revision] of Object.entries(SHIPPED_REVISION)) {
    if ((nextSeen[id] ?? 0) < revision) nextSeen[id] = revision;
  }
  return { archive: changed ? { ...stored, folders } : stored, seen: nextSeen };
}

/** Add shipped factories and sheets that this browser does not already have, and file a shipped sheet in the factory it was published under. An existing sheet's drawing is left as it is. */
export function adoptPublished(stored: Archive): Archive {
  const published = publishedLibrary();
  const knownIds = new Set<string>();
  visitFolders(stored.folders, (folder) => {
    for (const mifa of folder.mifas) knownIds.add(mifa.id);
  });
  let changed = false;
  let folders = mapFolders(stored.folders, (folder) => {
    const source = published.folders.find((item) => item.id === folder.id) ?? published.folders.find((item) => item.name === folder.name);
    if (!source) return folder;
    const ids = new Set(folder.mifas.map((mifa) => mifa.id));
    const names = new Set(folder.mifas.map((mifa) => mifa.document.project.name));
    const added = source.mifas.filter((mifa) => !ids.has(mifa.id) && !names.has(mifa.document.project.name) && !knownIds.has(mifa.id));
    if (!added.length) return folder;
    changed = true;
    for (const mifa of added) knownIds.add(mifa.id);
    return { ...folder, mifas: [...folder.mifas, ...added] };
  });
  const folderIds = new Set<string>();
  const folderNames = new Set<string>();
  visitFolders(folders, (folder) => {
    folderIds.add(folder.id);
    folderNames.add(folder.name);
  });
  const addedFolders = published.folders
    .filter((folder) => !folderIds.has(folder.id) && !folderNames.has(folder.name))
    .map((folder) => ({ ...folder, mifas: folder.mifas.filter((mifa) => !knownIds.has(mifa.id)) }));
  if (addedFolders.length) {
    changed = true;
    folders = [...folders, ...addedFolders];
  }
  let archive: Archive = { ...stored, folders };
  for (const source of published.folders) {
    const home = findNamedFolder(archive.folders, source.id, source.name);
    if (!home) continue;
    for (const shipped of source.mifas) {
      const moved = moveMifa(archive, shipped.id, home.id);
      if (moved === archive) continue;
      changed = true;
      archive = moved;
    }
  }
  if (!changed) return stored;
  return archive;
}

function findNamedFolder(folders: MifaFolder[], id: string, name: string): MifaFolder | null {
  let byId: MifaFolder | null = null;
  let byName: MifaFolder | null = null;
  visitFolders(folders, (folder) => {
    if (!byId && folder.id === id) byId = folder;
    if (!byName && folder.name === name) byName = folder;
  });
  return byId ?? byName;
}
