const reqConfig = [
    {
        id: 1,
        "reqName": 'Req-1',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-1.1',
            "controls": [
              { "title": 'Control-1.1.1', "testingProcedure":["1.1.1"] },
              { "title": 'Control-1.1.2', "testingProcedure":["1.1.2a", "1.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-1.2',
            "controls": [
              { "title": 'Control-1.2.1', "testingProcedure":["1.2.1a", "1.2.1b"] },
              { "title": 'Control-1.2.2', "testingProcedure":["1.2.2a", "1.2.2b", "1.2.2c"] },
              { "title": 'Control-1.2.3', "testingProcedure":["1.2.3a", "1.2.3b"] },
              { "title": 'Control-1.2.4', "testingProcedure":["1.2.4a", "1.2.4b"] },
              { "title": 'Control-1.2.5', "testingProcedure":["1.2.5a", "1.2.5b"] },
              { "title": 'Control-1.2.6', "testingProcedure":["1.2.6a", "1.2.6b"] },
              { "title": 'Control-1.2.7', "testingProcedure":["1.2.7a", "1.2.7b", "1.2.7c"] },
              { "title": 'Control-1.2.8', "testingProcedure":["1.2.8"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-1.3',
            "controls": [
              { id: 1, "title": 'Control-1.3.1', "testingProcedure":["1.3.1a", "1.3.1b"] },
              { id: 2, "title": 'Control-1.3.2', "testingProcedure":["1.3.2a", "1.3.2b"] },
              { id: 3, "title": 'Control-1.3.3', "testingProcedure":["1.3.3"] },
            ]
          },
          {
            id: 4,
            "title": 'Sub-req-1.4',
            "controls": [
              { "title": 'Control-1.4.1', "testingProcedure":["1.4.1a", "1.4.1b"] },
              {  "title": 'Control-1.4.2', "testingProcedure":["1.4.2"] },
              { "title": 'Control-1.4.3', "testingProcedure":["1.4.3", "1.4.3"] },
              {  "title": 'Control-1.4.4', "testingProcedure":["1.4.4a", "1.4.4b"] },
              {  "title": 'Control-1.4.5', "testingProcedure":["1.4.5a", "1.4.5b"] },
            ]
          },
          {
            id: 5,
            "title": 'Sub-req-1.5',
            "controls": [
              {  "title": 'Control-1.5.1', "testingProcedure":["1.5.1a", "1.5.1b"] },
            ]
          }
        ]
      },
      {
        id: 2,
        "reqName": 'Req-2',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-2.1',
            "controls": [
              {  "title": 'Control-2.1.1', "testingProcedure":["2.1.1"] },
              { "title": 'Control-2.1.2', "testingProcedure":["2.1.2a", "2.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-2.2',
            "controls": [
              {  "title": 'Control-2.2.1', "testingProcedure":["2.2.1a", "2.2.1b", "2.2.1c"] },
              { "title": 'Control-2.2.2', "testingProcedure":["2.2.2a", "2.2.2b", "2.2.2c"] },
              {  "title": 'Control-2.2.3', "testingProcedure":["2.2.3a", "2.2.3b", "2.2.3c"] },
              {  "title": 'Control-2.2.4', "testingProcedure":["2.2.4a", "2.2.4b"] },
              { "title": 'Control-2.2.5', "testingProcedure":["2.2.5a", "2.2.5b"] },
              {  "title": 'Control-2.2.6', "testingProcedure":["2.2.6a", "2.2.6b", "2.2.6c"] },
              {  "title": 'Control-2.2.7', "testingProcedure":["2.2.7a", "2.2.7b", "2.2.7c", "2.2.7d"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-2.3',
            "controls": [
              {  "title": 'Control-2.3.1', "testingProcedure":["2.3.1a", "2.3.1b", "2.3.1c"] },
              { "title": 'Control-2.3.2', "testingProcedure":["2.3.2"] },
            ]
          }
        ]
      },
      {
        id: 3,
        "reqName": 'Req-3',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-3.1',
            "controls": [
              {  "title": 'Control-3.1.1', "testingProcedure":["3.1.1"] },
              {  "title": 'Control-3.1.2', "testingProcedure":["3.1.2a", "3.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-3.2',
            "controls": [
              {  "title": 'Control-3.2.1', "testingProcedure":["3.2.1a", "3.2.1b", "3.2.1c"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-3.3',
            "controls": [
              {  "title": 'Control-3.3.1', "testingProcedure":["3.3.1a", "3.3.1b"] },
              {  "title": 'Control-3.3.1.1', "testingProcedure":["3.3.1.1"] },
              {  "title": 'Control-3.3.1.2', "testingProcedure":["3.3.1.2"] },
              {  "title": 'Control-3.3.1.3', "testingProcedure":["3.3.1.3"] },
              {  "title": 'Control-3.3.2', "testingProcedure":["3.3.2"] },
              {  "title": 'Control-3.3.3', "testingProcedure":["3.3.3a", "3.3.3b"] },
            ]
          },
          {
            id: 4,
            "title": 'Sub-req-3.4',
            "controls": [
              {  "title": 'Control-3.4.1', "testingProcedure":["3.4.1a", "3.4.1b", "3.4.1c"] },
              {  "title": 'Control-3.4.2', "testingProcedure":["3.4.2a", "3.4.2b", "3.4.2c"] },
            ]
          },
          {
            id: 5,
            "title": 'Sub-req-3.5',
            "controls": [
              {  "title": 'Control-3.5.1', "testingProcedure":["3.5.1a", "3.5.1b", "3.5.1c"] },
              {  "title": 'Control-3.5.1.1', "testingProcedure":["3.5.1.1a", "3.5.1.1b", "3.5.1.1c", "3.5.1.1d"] },
              {  "title": 'Control-3.5.1.2', "testingProcedure":["3.5.1.2a", "3.5.1.2b"] },
              {  "title": 'Control-3.5.1.3' , "testingProcedure":["3.5.1.3a", "3.5.1.3b"] },
            ]
          },
          {
            id: 6,
            "title": 'Sub-req-3.6',
            "controls": [
              {  "title": 'Control-3.6.1', "testingProcedure":["3.6.1"] },
              {  "title": 'Control-3.6.1.1', "testingProcedure":["3.6.1.1"] },
              {  "title": 'Control-3.6.1.2', "testingProcedure":["3.6.1.2a", "3.6.1.2b", "3.6.1.2c"] },
              {  "title": 'Control-3.6.1.3', "testingProcedure":["3.6.1.3"] },
              {  "title": 'Control-3.6.1.4', "testingProcedure":["3.6.1.4"] },
            ]
          },
          {
            id: 7,
            "title": 'Sub-req-3.7',
            "controls": [
              { id: 1, "title": 'Control-3.7.1', "testingProcedure":["3.7.1a", "3.7.1b"] },
              {  "title": 'Control-3.7.2', "testingProcedure":["3.7.2a", "3.7.2b"] },
              {  "title": 'Control-3.7.3', "testingProcedure":["3.7.3a", "3.7.3b"] },
              {  "title": 'Control-3.7.4', "testingProcedure":["3.7.4a", "3.7.4b"] },
              {  "title": 'Control-3.7.5', "testingProcedure":["3.7.5a", "3.7.5b"] },
              {  "title": 'Control-3.7.6', "testingProcedure":["3.7.6a", "3.7.6b"] },
              {  "title": 'Control-3.7.7', "testingProcedure":["3.7.7a", "3.7.7b"] },
              {  "title": 'Control-3.7.8', "testingProcedure":["3.7.8a", "3.7.8b"] },
              {  "title": 'Control-3.7.9', "testingProcedure":["3.7.9"] },
            ]
          }
        ]
      },
      {
        id: 4,
        "reqName": 'Req-4',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-4.1',
            "controls": [
              {  "title": 'Control-4.1.1', "testingProcedure":["4.1.1"] },
              { "title": 'Control-4.1.2',  "testingProcedure":["4.1.2a", "4.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-4.2',
            "controls": [
              {  "title": 'Control-4.2.1', "testingProcedure":["4.2.1a", "4.2.1b", "4.2.1c", "4.2.1d"] },
              { "title": 'Control-4.2.1.1', "testingProcedure":["4.2.1.1a", "4.2.1.1b"] },
              {  "title": 'Control-4.2.1.2', "testingProcedure":["4.2.1.2"] },
              {  "title": 'Control-4.2.2', "testingProcedure":["4.2.2a", "4.2.2b"] },
            ]
          },
        ]
      },
      {
        id: 5,
        "reqName": 'Req-5',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-5.1',
            "controls": [
              {  "title": 'Control-5.1.1', "testingProcedure":["5.1.1"] },
              {  "title": 'Control-5.1.2', "testingProcedure":["5.1.2a", "5.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-5.2',
            "controls": [
              {  "title": 'Control-5.2.1', "testingProcedure":["5.2.1a", "5.2.1b"] },
              {  "title": 'Control-5.2.2', "testingProcedure":["5.2.2"] },
              {  "title": 'Control-5.2.3', "testingProcedure":["5.2.3a", "5.2.3b", "5.2.3c"] },
              {  "title": 'Control-5.2.3.1', "testingProcedure":["5.2.3.1a", "5.2.3.1b"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-5.3',
            "controls": [
              {  "title": 'Control-5.3.1', "testingProcedure":["5.3.1a", "5.3.1b"] },
              {  "title": 'Control-5.3.2', "testingProcedure":["5.3.2a", "5.3.2b", "5.3.2c"] },
              {  "title": 'Control-5.3.2.1', "testingProcedure":["5.3.2.1a", "5.3.2.1b"] },
              { "title": 'Control-5.3.3', "testingProcedure":["5.3.3a", "5.3.3b", "5.3.3c"] },
              {  "title": 'Control-5.3.4', "testingProcedure":["5.3.4"] },
              {  "title": 'Control-5.3.5', "testingProcedure":["5.3.5a", "5.3.5b"] },
            ]
          },
          {
            id: 4,
            "title": 'Sub-req-5.4',
            "controls": [
              {  "title": 'Control-5.4.1', "testingProcedure":["5.4.1"] },
            ]
          },
        ]
      },
      {
        id: 6,
        "reqName": 'Req-6',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-6.1',
            "controls": [
              {  "title": 'Control-6.1.1', "testingProcedure":["6.1.1"] },
              {  "title": 'Control-6.1.2', "testingProcedure":["6.1.2a", "6.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-6.2',
            "controls": [
              {  "title": 'Control-6.2.1', "testingProcedure":["6.2.1"] },
              {  "title": 'Control-6.2.2', "testingProcedure":["6.2.2a", "6.2.2b"] },
              {  "title": 'Control-6.2.3', "testingProcedure":["6.2.3a", "6.2.3b"] },
              {  "title": 'Control-6.2.3.1', "testingProcedure":["6.2.3.1a", "6.2.3.1b"] },
              {  "title": 'Control-6.2.4', "testingProcedure":["6.2.4"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-6.3',
            "controls": [
              {  "title": 'Control-6.3.1', "testingProcedure":["6.3.1a", "6.3.1b"] },
              {  "title": 'Control-6.3.2', "testingProcedure":["6.3.2a", "6.3.2b"] },
              {  "title": 'Control-6.3.3', "testingProcedure":["6.3.3a", "6.3.3b"] },
            ]
          },
          {
            id: 4,
            "title": 'Sub-req-6.4',
            "controls": [
              {  "title": 'Control-6.4.1', "testingProcedure":["6.4.1"] },
              {  "title": 'Control-6.4.2', "testingProcedure":["6.4.2"] },
              {  "title": 'Control-6.4.3', "testingProcedure":["6.4.3a", "6.4.3b"] },
            ]
          },
          {
            id: 5,
            "title": 'Sub-req-6.5',
            "controls": [
              {  "title": 'Control-6.5.1', "testingProcedure":["6.5.1a", "6.5.1b"] },
              {  "title": 'Control-6.5.2', "testingProcedure":["6.5.2"] },
              { "title": 'Control-6.5.3', "testingProcedure":["6.5.3a", "6.5.3b", "6.5.3c"] },
              {  "title": 'Control-6.5.4', "testingProcedure":["6.5.4a", "6.5.4b"] },
              { "title": 'Control-6.5.5', "testingProcedure":["6.5.5a", "6.5.5b", "6.5.5c"] },
              {  "title": 'Control-6.5.6', "testingProcedure":["6.5.6a", "6.5.6b", "6.5.6c"] },
            ]
          },
        ]
      },
      {
        id: 7,
        "reqName": 'Req-7',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-7.1',
            "controls": [
              {  "title": 'Control-7.1.1', "testingProcedure":["7.1.1"] },
              {  "title": 'Control-7.1.2', "testingProcedure":["7.1.2a", "7.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-7.2',
            "controls": [
              {  "title": 'Control-7.2.1', "testingProcedure":["7.2.1a", "7.2.1b"] },
              {  "title": 'Control-7.2.2', "testingProcedure":["7.2.2a", "7.2.2b", "7.2.2c"] },
              { "title": 'Control-7.2.3', "testingProcedure":["7.2.3"] },
              {  "title": 'Control-7.2.4', "testingProcedure":["7.2.4a", "7.2.4b"] },
              {  "title": 'Control-7.2.5', "testingProcedure":["7.2.5a", "7.2.5b"] },
              {  "title": 'Control-7.2.5.1', "testingProcedure":["7.2.5.1a", "7.2.5.1b", "7.2.5.1c"] },
              {  "title": 'Control-7.2.6', "testingProcedure":["7.2.6a", "7.2.6b"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-7.3',
            "controls": [
              {  "title": 'Control-7.3.1', "testingProcedure":["7.3.1"] },
              {  "title": 'Control-7.3.2', "testingProcedure":["7.3.2"] },
              {  "title": 'Control-7.3.3', "testingProcedure":["7.3.3"] },
            ]
          },
        ]
      },
      {
        id: 8,
        "reqName": 'Req-8',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-8.1',
            "controls": [
              {  "title": 'Control-8.1.1', "testingProcedure":["8.1.1"] },
              {  "title": 'Control-8.1.2', "testingProcedure":["8.1.2a", "8.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-8.2',
            "controls": [
              {  "title": 'Control-8.2.1', "testingProcedure":["8.2.1a", "8.2.1b"] },
              {  "title": 'Control-8.2.2', "testingProcedure":["8.2.2a", "8.2.2b", "8.2.2c"] },
              {  "title": 'Control-8.2.3', "testingProcedure":["8.2.3"] },
              { "title": 'Control-8.2.4', "testingProcedure":["8.2.4"] },
              {  "title": 'Control-8.2.5', "testingProcedure":["8.2.5a", "8.2.5b"] },
              {  "title": 'Control-8.2.6', "testingProcedure":["8.2.6"] },
              {  "title": 'Control-8.2.7', "testingProcedure":["8.2.7"] },
              {  "title": 'Control-8.2.8', "testingProcedure":["8.2.8"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-8.3',
            "controls": [
              { "title": 'Control-8.3.1', "testingProcedure":["8.3.1a", "8.3.1b"] },
              { "title": 'Control-8.3.2', "testingProcedure":["8.3.2a", "8.3.2b", "8.3.2c"] },
              { "title": 'Control-8.3.3', "testingProcedure":["8.3.3"] },
              { "title": 'Control-8.3.4', "testingProcedure":["8.3.4a", "8.3.4b"] },
              { "title": 'Control-8.3.5', "testingProcedure":["8.3.5"] },
              { "title": 'Control-8.3.6', "testingProcedure":["8.3.6"] },
              { "title": 'Control-8.3.7', "testingProcedure":["8.3.7"] },
              { "title": 'Control-8.3.8', "testingProcedure":["8.3.8a", "8.3.8b", "8.3.8c"] },
              { "title": 'Control-8.3.9', "testingProcedure":["8.3.9"] },
              { "title": 'Control-8.3.10', "testingProcedure":["8.3.10"] },
              { "title": 'Control-8.3.10.1', "testingProcedure":["8.3.10.1"] },
              { "title": 'Control-8.3.11', "testingProcedure":["8.3.11a", "8.3.11b", "8.3.11c"] },
            ]
            
          },
          {
            id: 4,
            "title": 'Sub-req-8.4',
            "controls": [
              { "title": 'Control-8.4.1', "testingProcedure":["8.4.1a", "8.4.1b"] },
              { "title": 'Control-8.4.2', "testingProcedure":["8.4.2a", "8.4.2b"] },
              { "title": 'Control-8.4.3', "testingProcedure":["8.4.3a", "8.4.3b"] },
            ]
          },
          {
            id: 5,
            "title": 'Sub-req-8.5',
            "controls": [
              {  "title": 'Control-8.5.1', "testingProcedure":["8.5.1a", "8.5.1b", "8.5.1c", "8.5.1d"] },
            ]
          },
          {
            id: 6,
            "title": 'Sub-req-8.6',
            "controls": [
              { "title": 'Control-8.6.1', "testingProcedure":["8.6.1"] },
              { "title": 'Control-8.6.2', "testingProcedure":["8.6.2a", "8.6.2b"] },
              { "title": 'Control-8.6.3', "testingProcedure":["8.6.3a", "8.6.3b", "8.6.3c"] },
            ]
          },
        ]
      },
      {
        id: 9,
        "reqName": 'Req-9',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-9.1',
            "controls": [
              {  "title": 'Control-9.1.1', "testingProcedure":["9.1.1"] },
              { "title": 'Control-9.1.2', "testingProcedure":["9.1.2a", "9.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-9.2',
            "controls": [
              { "title": 'Control-9.2.1', "testingProcedure":["9.2.1"] },
              { "title": 'Control-9.2.1.1', "testingProcedure":["9.2.1.1a", "9.2.1.1b", "9.2.1.1c"] },
              { "title": 'Control-9.2.2', "testingProcedure":["9.2.2"] },
              { "title": 'Control-9.2.3', "testingProcedure":["9.2.3"] },
              { "title": 'Control-9.2.4', "testingProcedure":["9.2.4"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-9.3',
            "controls": [
              { "title": 'Control-9.3.1', "testingProcedure":["9.3.1a", "9.3.1b", "9.3.1c"] },
              { "title": 'Control-9.3.1.1', "testingProcedure":["9.3.1.1a", "9.3.1.1b", "9.3.1.1c"] },
              { "title": 'Control-9.3.2', "testingProcedure":["9.3.2a", "9.3.2b", "9.3.2c", "9.3.2d", "9.3.2e"] },
              { "title": 'Control-9.3.3', "testingProcedure":["9.3.3"] },
              { "title": 'Control-9.3.4', "testingProcedure":["9.3.4a", "9.3.4b", "9.3.4c"] },
            ]
          },
          {
            id: 4,
            "title": 'Sub-req-9.4',
            "controls": [
              { "title": 'Control-9.4.1', "testingProcedure":["9.4.1"] },
              { "title": 'Control-9.4.1.1', "testingProcedure":["9.4.1.1a", "9.4.1.1b"] },
              { "title": 'Control-9.4.1.2', "testingProcedure":["9.4.1.2a", "9.4.1.2b"] },
              { "title": 'Control-9.4.2', "testingProcedure":["9.4.2a", "9.4.2b"] },
              { "title": 'Control-9.4.3', "testingProcedure":["9.4.3a", "9.4.3b", "9.4.3c"] },
              { "title": 'Control-9.4.4', "testingProcedure":["9.4.4a", "9.4.4b"] },
              { "title": 'Control-9.4.5', "testingProcedure":["9.4.5"] },
              { "title": 'Control-9.4.5.1', "testingProcedure":["9.4.5.1a", "9.4.5.1b"] },
              { "title": 'Control-9.4.6', "testingProcedure":["9.4.6a", "9.4.6b", "9.4.6c"] },
              { "title": 'Control-9.4.7', "testingProcedure":["9.4.7a", "9.4.7b"] },
            ]
          },
          {
            id: 5,
            "title": 'Sub-req-9.5',
            "controls": [
              { "title": 'Control-9.5.1', "testingProcedure":["9.5.1"] },
              { "title": 'Control-9.5.1.1', "testingProcedure":["9.5.1.1a", "9.5.1.1b", "9.5.1.1c"] },
              { "title": 'Control-9.5.1.2', "testingProcedure":["9.5.1.2"] },
              { "title": 'Control-9.5.1.2.1', "testingProcedure":["9.5.1.2.1a", "9.5.1.2.1b"] },
              { "title": 'Control-9.5.1.3', "testingProcedure":["9.5.1.3a", "9.5.1.3b"] },
            ]
          }
        ]
      },
      {
        id: 10,
        "reqName": 'Req-10',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-10.1',
            "controls": [
              {  "title": 'Control-10.1.1', "testingProcedure":["10.1.1"] },
              {  "title": 'Control-10.1.2', "testingProcedure":["10.1.2a", "10.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-10.2',
            "controls": [
              { "title": 'Control-10.2.1', "testingProcedure":["10.2.1"] },
              { "title": 'Control-10.2.1.1', "testingProcedure":["10.2.1.1"] },
              { "title": 'Control-10.2.1.2', "testingProcedure":["10.2.1.2"] },
              { "title": 'Control-10.2.1.3', "testingProcedure":["10.2.1.3"] },
              { "title": 'Control-10.2.1.4', "testingProcedure":["10.2.1.4"] },
              { "title": 'Control-10.2.1.5', "testingProcedure":["10.2.1.5"] },
              { "title": 'Control-10.2.1.6', "testingProcedure":["10.2.1.6"] },
              { "title": 'Control-10.2.1.7', "testingProcedure":["10.2.1.7"] },
              { "title": 'Control-10.2.2', "testingProcedure":["10.2.2"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-10.3',
            "controls": [
              { "title": 'Control-10.3.1', "testingProcedure":["10.3.1"] },
              { "title": 'Control-10.3.2', "testingProcedure":["10.3.2"] },
              { "title": 'Control-10.3.3', "testingProcedure":["10.3.3"] },
              { "title": 'Control-10.3.4', "testingProcedure":["10.3.4"] },
            ]
          },
          {
            id: 4,
            "title": 'Sub-req-10.4',
            "controls": [
              { "title": 'Control-10.4.1', "testingProcedure":["10.4.1a", "10.4.1b"] },
              { "title": 'Control-10.4.1.1', "testingProcedure":["10.4.1.1"] },
              { "title": 'Control-10.4.2', "testingProcedure":["10.4.2a", "10.4.2b"] },
              { "title": 'Control-10.4.2.1', "testingProcedure":["10.4.2.1a", "10.4.2.1b"] },
              { "title": 'Control-10.4.3', "testingProcedure":["10.4.3a", "10.4.3b"] },
            ]
          },
          {
            id: 5,
            "title": 'Sub-req-10.5',
            "controls": [
              { "title": 'Control-10.5.1', "testingProcedure":["10.5.1a", "10.5.1b", "10.5.1c"] },
            ]
          },
          {
            id: 6,
            "title": 'Sub-req-10.6',
            "controls": [
              { "title": 'Control-10.6.1', "testingProcedure":["10.6.1"] },
              {  "title": 'Control-10.6.2', "testingProcedure":["10.6.2"] },
              {  "title": 'Control-10.6.3', "testingProcedure":["10.6.3a", "10.6.3b"] },
            ]
          },
          {
            id: 7,
            "title": 'Sub-req-10.7',
            "controls": [
              { "title": 'Control-10.7.1', "testingProcedure":["10.7.1a", "10.7.1b"] },
              {  "title": 'Control-10.7.2', "testingProcedure":["10.7.2a", "10.7.2b"] },
              {  "title": 'Control-10.7.3', "testingProcedure":["10.7.3a", "10.7.3b"] },
            ]
          }
        ]
      },
      {
        id: 11,
        "reqName": 'Req-11',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-11.1',
            "controls": [
              {  "title": 'Control-11.1.1', "testingProcedure":["11.1.1"] },
              {  "title": 'Control-11.1.2', "testingProcedure":["11.1.2a", "11.1.2b"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-11.2',
            "controls": [
              {  "title": 'Control-11.2.1', "testingProcedure":["11.2.1a", "11.2.1b", "11.2.1c", "11.2.1d"] },
              {  "title": 'Control-11.2.2', "testingProcedure":["11.2.2"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-11.3',
            "controls": [
              { "title": 'Control-11.3.1', "testingProcedure":["11.3.1a", "11.3.1b", "11.3.1c", "11.3.1d"] },
              { "title": 'Control-11.3.1.1', "testingProcedure":["11.3.1.1a", "11.3.1.1b"] },
              { "title": 'Control-11.3.1.2', "testingProcedure":["11.3.1.2a", "11.3.1.2b", "11.3.1.2c", "11.3.1.2d"] },
              { "title": 'Control-11.3.1.3', "testingProcedure":["11.3.1.3a", "11.3.1.3b", "11.3.1.3c"] },
              { "title": 'Control-11.3.2', "testingProcedure":["11.3.2a", "11.3.2b", "11.3.2c"] },
              { "title": 'Control-11.3.2.1', "testingProcedure":["11.3.2.1a", "11.3.2.1b", "11.3.2.1c"] },
            ]
          },
          {
            id: 4,
            "title": 'Sub-req-11.4',
            "controls": [
              { "title": 'Control-11.4.1', "testingProcedure":["11.4.1"] },
              { "title": 'Control-11.4.2', "testingProcedure":["11.4.2a", "11.4.2b"] },
              { "title": 'Control-11.4.3', "testingProcedure":["11.4.3a", "11.4.3b"] },
              { "title": 'Control-11.4.4', "testingProcedure":["11.4.4"] },
              { "title": 'Control-11.4.5', "testingProcedure":["11.4.5a", "11.4.5b", "11.4.5c"] },
              { "title": 'Control-11.4.6', "testingProcedure":["11.4.6a", "11.4.6b"] },
              { "title": 'Control-11.4.7', "testingProcedure":["11.4.7"] },
            ]
          },
          {
            id: 5,
            "title": 'Sub-req-11.5',
            "controls": [
              { "title": 'Control-11.5.1', "testingProcedure":["11.5.1a", "11.5.1b", "11.5.1c"] },
              { "title": 'Control-11.5.1.1', "testingProcedure":["11.5.1.1a", "11.5.1.1b", "11.5.1.1c"] },
              {  "title": 'Control-11.5.2', "testingProcedure":["11.5.2a", "11.5.2b"] },
            ]
          },
          {
            id: 6,
            "title": 'Sub-req-11.6',
            "controls": [
              { "title": 'Control-11.6.1', "testingProcedure":["11.6.1a", "11.6.1b", "11.6.1c", "11.6.1d"] },
            ]
          }
        ]
      },
      {
        id: 12,
        "reqName": 'Req-12',
        "subReq": [
          {
            id: 1,
            "title": 'Sub-req-12.1',
            "controls": [
              {  "title": 'Control-12.1.1', "testingProcedure":["12.1.1"] },
              { "title": 'Control-12.1.2', "testingProcedure":["12.1.2"] },
              {  "title": 'Control-12.1.3', "testingProcedure":["12.1.3"] },
              {  "title": 'Control-12.1.4', "testingProcedure":["12.1.4"] },
            ]
          },
          {
            id: 2,
            "title": 'Sub-req-12.2',
            "controls": [
              {  "title": 'Control-12.2.1', "testingProcedure":["12.2.1"] },
            ]
          },
          {
            id: 3,
            "title": 'Sub-req-12.3',
            "controls": [
              {  "title": 'Control-12.3.1', "testingProcedure":["12.3.1"] },
              {  "title": 'Control-12.3.2', "testingProcedure":["12.3.2"] },
              {  "title": 'Control-12.3.3', "testingProcedure":["12.3.3"] },
              {  "title": 'Control-12.3.4', "testingProcedure":["12.3.4"] },
            ]
          },
          {
            id: 4,
            "title": 'Sub-req-12.4',
            "controls": [
              {  "title": 'Control-12.4.1', "testingProcedure":["12.4.1"] },
              {  "title": 'Control-12.4.2', "testingProcedure":["12.4.2a", "12.4.2b"] },
              {  "title": 'Control-12.4.2.1', "testingProcedure":["12.4.2.1"] },
            ]
          },
          {
            id: 5,
            "title": 'Sub-req-12.5',
            "controls": [
              {  "title": 'Control-12.5.1', "testingProcedure":["12.5.1a", "12.5.1b"] },
              {  "title": 'Control-12.5.2', "testingProcedure":["12.5.2a", "12.5.2b"] },
              {  "title": 'Control-12.5.2.1', "testingProcedure":["12.5.2.1a", "12.5.2.1b"] },
              {  "title": 'Control-12.5.3', "testingProcedure":["12.5.3a", "12.5.3b"] },
            ]
          },
          {
            id: 6,
            "title": 'Sub-req-12.6',
            "controls": [
              { "title": 'Control-12.6.1', "testingProcedure":["12.6.1"] },
              { "title": 'Control-12.6.2', "testingProcedure":["12.6.2"] },
              { "title": 'Control-12.6.3', "testingProcedure":["12.6.3a", "12.6.3b", "12.6.3c", "12.6.3d"] },
              { "title": 'Control-12.6.3.1', "testingProcedure":["12.6.3.1"] },
              { "title": 'Control-12.6.3.2', "testingProcedure":["12.6.3.2"] },
            ]
            
          },
          {
            id: 7,
            "title": 'Sub-req-12.7',
            "controls": [
              {  "title": 'Control-12.7.1', "testingProcedure":["12.7.1"] },
            ]
          },
          {
            id: 8,
            "title": 'Sub-req-12.8',
            "controls": [
              { "title": 'Control-12.8.1', "testingProcedure":["12.8.1a", "12.8.1b"] },
              { "title": 'Control-12.8.2', "testingProcedure":["12.8.2a", "12.8.2b"] },
              { "title": 'Control-12.8.3', "testingProcedure":["12.8.3a", "12.8.3b"] },
              { "title": 'Control-12.8.4', "testingProcedure":["12.8.4a", "12.8.4b"] },
              { "title": 'Control-12.8.5', "testingProcedure":["12.8.5a", "12.8.5b"] },
            ]            
          },
          {
            id: 9,
            "title": 'Sub-req-12.9',
            "controls": [
              {  "title": 'Control-12.9.1', "testingProcedure":["12.9.1"] },
              {  "title": 'Control-12.9.2', "testingProcedure":["12.9.2"] },
            ]
          },
          {
            id: 10,
            "title": 'Sub-req-12.10',
            "controls": [
              { "title": 'Control-12.10.1', "testingProcedure":["12.10.1a", "12.10.1b"] },
              { "title": 'Control-12.10.2', "testingProcedure":["12.10.2"] },
              { "title": 'Control-12.10.3', "testingProcedure":["12.10.3"] },
              { "title": 'Control-12.10.4', "testingProcedure":["12.10.4"] },
              { "title": 'Control-12.10.4.1', "testingProcedure":["12.10.4.1a", "12.10.4.1b"] },
              { "title": 'Control-12.10.5', "testingProcedure":["12.10.5"] },
              { "title": 'Control-12.10.6', "testingProcedure":["12.10.6a", "12.10.6b"] },
              { "title": 'Control-12.10.7', "testingProcedure":["12.10.7a", "12.10.7b"] },
            ]            
          }
        ]
      },
]

export default reqConfig;