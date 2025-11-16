var APP_DATA = {
  "scenes": [
    {
      "id": "0-left-side-view",
      "name": "Left side view",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.724537563737508,
          "pitch": 0.011834031959445213,
          "rotation": 0,
          "target": "1-building-front"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-building-front",
      "name": "Building front",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5656243066801601,
          "pitch": 0.09899072310371437,
          "rotation": 0,
          "target": "2-parking"
        },
        {
          "yaw": -1.4990989905009933,
          "pitch": 0.042212631945055534,
          "rotation": 0,
          "target": "0-left-side-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-parking",
      "name": "Parking",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.745031868679952,
          "pitch": 0.15964647317010616,
          "rotation": 0,
          "target": "3-parking-left"
        },
        {
          "yaw": -2.825345480373038,
          "pitch": 0.1420329103763187,
          "rotation": 0,
          "target": "1-building-front"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-parking-left",
      "name": "Parking left",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5254294407507896,
          "pitch": 0.24405193918282642,
          "rotation": 0,
          "target": "4-stairs"
        },
        {
          "yaw": 1.7510801571079426,
          "pitch": 0.17504359230781041,
          "rotation": 0,
          "target": "12-lift"
        },
        {
          "yaw": 2.704617807893751,
          "pitch": 0.17119275327885575,
          "rotation": 0,
          "target": "2-parking"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-stairs",
      "name": "Stairs",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.07092966140449164,
          "pitch": 0.4585086280558457,
          "rotation": 0,
          "target": "3-parking-left"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-hallway",
      "name": "Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.214054646664735,
          "pitch": 0.26306098712405834,
          "rotation": 0,
          "target": "4-stairs"
        },
        {
          "yaw": -1.9572070379004707,
          "pitch": 0.24957303026901556,
          "rotation": 0,
          "target": "6-living-room"
        },
        {
          "yaw": -0.06896551487096403,
          "pitch": 0.24991145086783817,
          "rotation": 0,
          "target": "6-living-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-living-room",
      "name": "Living room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.23354952621935254,
          "pitch": 0.2810219601005848,
          "rotation": 0,
          "target": "5-hallway"
        },
        {
          "yaw": 1.9108921205249008,
          "pitch": 0.29429832055719984,
          "rotation": 0,
          "target": "8-passage"
        },
        {
          "yaw": -2.915996679540516,
          "pitch": 0.28749508955370295,
          "rotation": 0,
          "target": "7-balcony"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-balcony",
      "name": "Balcony",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.1687991779701123,
          "pitch": 0.4000838486034244,
          "rotation": 0,
          "target": "6-living-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-passage",
      "name": "Passage",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.1259670433922473,
          "pitch": 0.46004024358302686,
          "rotation": 0,
          "target": "6-living-room"
        },
        {
          "yaw": -1.9510151454785252,
          "pitch": 0.28863442806952655,
          "rotation": 0,
          "target": "9-bedroom"
        },
        {
          "yaw": 1.5461354853534797,
          "pitch": 0.3915454589538747,
          "rotation": 0,
          "target": "13-bathroom"
        },
        {
          "yaw": -0.11052945069751985,
          "pitch": 0.2246998116463068,
          "rotation": 0,
          "target": "14-toilet"
        },
        {
          "yaw": 0.6464390358299248,
          "pitch": 0.298414605114683,
          "rotation": 0,
          "target": "10-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-bedroom",
      "name": "Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.3731473391485878,
          "pitch": 0.4127757497976994,
          "rotation": 0,
          "target": "8-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.4639010792527953,
          "pitch": 0.39799464182972955,
          "rotation": 0,
          "target": "8-passage"
        },
        {
          "yaw": -1.8733490838921725,
          "pitch": 0.2602317167702193,
          "rotation": 0,
          "target": "11-gallery"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-gallery",
      "name": "Gallery",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.0412781031845846,
          "pitch": 0.22286953101002283,
          "rotation": 0,
          "target": "10-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-lift",
      "name": "Lift",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.1035461855223616,
          "pitch": -0.06518850966089751,
          "rotation": 0,
          "target": "5-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-bathroom",
      "name": "Bathroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.9673278254988666,
          "pitch": 0.2480859340958972,
          "rotation": 0,
          "target": "8-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-toilet",
      "name": "Toilet",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1500,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.6137953916250165,
          "pitch": 0.2576248127812253,
          "rotation": 0,
          "target": "8-passage"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
