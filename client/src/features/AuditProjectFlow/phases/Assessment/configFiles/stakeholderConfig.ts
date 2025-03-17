const stakeholderConfig = [
    {
        id: 1,
        reqName: 'John Doe',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '1.1.1' },
              { id: 2, title: '1.1.2' }
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '1.2.1' },
              { id: 2, title: '1.2.2' },
              { id: 3, title: '1.2.3' },
              { id: 4, title: '1.2.4' },
              { id: 5, title: '1.2.5' },
              { id: 6, title: '1.2.6' },
              { id: 7, title: '1.2.7' },
              { id: 8, title: '1.2.8' }
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '1.3.1' },
              { id: 2, title: '1.3.2' },
              { id: 3, title: '1.3.3' },
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '1.4.1' },
              { id: 2, title: '1.4.2' },
              { id: 3, title: '1.4.3' },
              { id: 4, title: '1.4.4' },
              { id: 5, title: '1.4.5' },
            ]
          },
          {
            id: 5,
            title: 'SUBREQ005',
            controls: [
              { id: 1, title: '1.5.1' },
            ]
          }
        ]
      },
      {
        id: 2,
        reqName: 'Mayank Sharma',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '2.1.1' },
              { id: 2, title: '2.1.2' },
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '2.2.1' },
              { id: 2, title: '2.2.2' },
              { id: 3, title: '2.2.3' },
              { id: 4, title: '2.2.4' },
              { id: 5, title: '2.2.5' },
              { id: 6, title: '2.2.6' },
              { id: 7, title: '2.2.7' },
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '2.3.1' },
              { id: 2, title: '2.3.2' },
            ]
          }
        ]
      },
      {
        id: 3,
        reqName: 'Tom Harday',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '3.1.1' },
              { id: 2, title: '3.1.2' }
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '3.2.1' },
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '3.3.1' },
              { id: 2, title: '3.3.1.1' },
              { id: 3, title: '3.3.1.2' },
              { id: 4, title: '3.3.1.3' },
              { id: 5, title: '3.3.2' },
              { id: 6, title: '3.3.3' },
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '3.4.1' },
              { id: 2, title: '3.4.2' },
            ]
          },
          {
            id: 5,
            title: 'SUBREQ005',
            controls: [
              { id: 1, title: '3.5.1' },
              { id: 2, title: '3.5.1.1' },
              { id: 3, title: '3.5.1.2' },
              { id: 4, title: '3.5.1.3' },
            ]
          },
          {
            id: 6,
            title: 'SUBREQ006',
            controls: [
              { id: 1, title: '3.6.1' },
              { id: 2, title: '3.6.1.1' },
              { id: 3, title: '3.6.1.2' },
              { id: 4, title: '3.6.1.3' },
              { id: 5, title: '3.6.1.4' },
            ]
          },
          {
            id: 7,
            title: 'SUBREQ007',
            controls: [
              { id: 1, title: '3.7.1' },
              { id: 2, title: '3.7.2' },
              { id: 3, title: '3.7.3' },
              { id: 4, title: '3.7.4' },
              { id: 5, title: '3.7.5' },
              { id: 6, title: '3.7.6' },
              { id: 7, title: '3.7.7' },
              { id: 8, title: '3.7.8' },
              { id: 9, title: '3.7.9' },
            ]
          }
        ]
      },
      {
        id: 4,
        reqName: 'Eshmeet Kaur',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '4.1.1' },
              { id: 2, title: '4.1.2' },
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '4.2.1' },
              { id: 2, title: '4.2.1.1' },
              { id: 3, title: '4.2.1.2' },
              { id: 4, title: '4.2.2' },
            ]
          },
        ]
      },
      {
        id: 5,
        reqName: 'Jane Smith',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '5.1.1' },
              { id: 2, title: '5.1.2' },
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '5.2.1' },
              { id: 2, title: '5.2.2' },
              { id: 3, title: '5.2.3' },
              { id: 4, title: '5.2.3.1' },
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '5.3.1' },
              { id: 2, title: '5.3.2' },
              { id: 3, title: '5.3.2.1' },
              { id: 4, title: '5.3.3' },
              { id: 4, title: '5.3.4' },
              { id: 4, title: '5.3.5' },
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '5.4.1' },
            ]
          },
        ]
      },
     
    ]

export default stakeholderConfig;