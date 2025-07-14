// Define the interfaces for the structure
interface Control {
    id: number;
    title: string;
  }
  
  interface SubRequirement {
    id: number;
    title: string;
    controls?: Control[];
  }
  
  interface Requirement {
    id: number;
    reqName: string;
    subReq: SubRequirement[];
  }
  
  // Define the requirement configuration array
  const reqConfig: Requirement[] = [
    {
      id: 0,
      reqName: 'Part 1',
      subReq:[
        {
          id: 1,
          title: 'Contact Information'
        },
        {
          id:2,
          title:"Business Overview"
        },
        {
          id:3,
          title:"Scope of work"
        },
        {
          id:4,
          title:"Reviewed Environments"
        },
        {
          id:5,
          title:"Quarterly Scans"
        },
        {
          id:6,
          title:"Sampling and Evidences"
        },
        
      ]
    },
    {
        id: 1,
        reqName: 'REQ001',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '1.1' },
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
        reqName: 'REQ002',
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
        reqName: 'REQ003',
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
        reqName: 'REQ004',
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
        reqName: 'REQ005',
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
      {
        id: 6,
        reqName: 'REQ006',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '6.1.1' },
              { id: 2, title: '6.1.2' },
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '6.2.1' },
              { id: 2, title: '6.2.2' },
              { id: 3, title: '6.2.3' },
              { id: 4, title: '6.2.3.1' },
              { id: 5, title: '6.2.4' },
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '6.3.1' },
              { id: 2, title: '6.3.2' },
              { id: 3, title: '6.3.3' },
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '6.4.1' },
              { id: 2, title: '6.4.2' },
              { id: 3, title: '6.4.3' },
            ]
          },
          {
            id: 5,
            title: 'SUBREQ005',
            controls: [
              { id: 1, title: '6.5.1' },
              { id: 2, title: '6.5.2' },
              { id: 3, title: '6.5.3' },
              { id: 4, title: '6.5.4' },
              { id: 5, title: '6.5.5' },
              { id: 6, title: '6.5.6' },
            ]
          },
        ]
      },
      {
        id: 7,
        reqName: 'REQ007',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '7.1.1' },
              { id: 2, title: '7.1.2' },
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '7.2.1' },
              { id: 2, title: '7.2.2' },
              { id: 3, title: '7.2.3' },
              { id: 4, title: '7.2.4' },
              { id: 5, title: '7.2.5' },
              { id: 6, title: '7.2.5.1' },
              { id: 7, title: '7.2.6' },
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '7.3.1' },
              { id: 2, title: '7.3.2' },
              { id: 3, title: '7.3.3' },
            ]
          },
        ]
      },
      {
        id: 8,
        reqName: 'REQ008',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '8.1.1' },
              { id: 2, title: '8.1.2' },
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '8.2.1' },
              { id: 2, title: '8.2.2' },
              { id: 3, title: '8.2.3' },
              { id: 4, title: '8.2.4' },
              { id: 5, title: '8.2.5' },
              { id: 6, title: '8.2.6' },
              { id: 7, title: '8.2.7' },
              { id: 8, title: '8.2.8' },
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '8.3.1' },
              { id: 2, title: '8.3.2' },
              { id: 3, title: '8.3.3' },
              { id: 4, title: '8.3.4' },
              { id: 5, title: '8.3.5' },
              { id: 6, title: '8.3.6' },
              { id: 7, title: '8.3.7' },
              { id: 8, title: '8.3.8' },
              { id: 9, title: '8.3.9' },
              { id: 10, title: '8.3.10' },
              { id: 11, title: '8.3.10.1' },
              { id: 12, title: '8.3.11' },
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '8.4.1' },
              { id: 2, title: '8.4.2' },
              { id: 3, title: '8.4.3' },
            ]
          },
          {
            id: 5,
            title: 'SUBREQ005',
            controls: [
              { id: 1, title: '8.5.1' },
            ]
          },
          {
            id: 6,
            title: 'SUBREQ006',
            controls: [
              { id: 1, title: '8.6.1' },
              { id: 2, title: '8.6.2' },
              { id: 3, title: '8.6.3' },
            ]
          },
        ]
      },
      {
        id: 9,
        reqName: 'REQ009',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '9.1.1' },
              { id: 2, title: '9.1.2' }
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '9.2.1' },
              { id: 2, title: '9.2.1.1' },
              { id: 3, title: '9.2.2' },
              { id: 4, title: '9.2.3' },
              { id: 5, title: '9.2.4' }
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '9.3.1' },
              { id: 2, title: '9.3.1.1' },
              { id: 3, title: '9.3.2' },
              { id: 4, title: '9.3.3' },
              { id: 5, title: '9.3.4' }
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '9.4.1' },
              { id: 2, title: '9.4.1.1' },
              { id: 3, title: '9.4.1.2' },
              { id: 4, title: '9.4.2' },
              { id: 5, title: '9.4.3' },
              { id: 6, title: '9.4.4' },
              { id: 7, title: '9.4.5' },
              { id: 8, title: '9.4.5.1' },
              { id: 9, title: '9.4.6' },
              { id: 10, title: '9.4.7' }
            ]
          },
          {
            id: 5,
            title: 'SUBREQ005',
            controls: [
              { id: 1, title: '9.5.1' },
              { id: 2, title: '9.5.1.1' },
              { id: 3, title: '9.5.1.2' },
              { id: 4, title: '9.5.1.2.1' },
              { id: 5, title: '9.5.1.3' }
            ]
          }
        ]
      },
      {
        id: 10,
        reqName: 'REQ0010',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '10.1.1' },
              { id: 2, title: '10.1.2' }
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '10.2.1' },
              { id: 2, title: '10.2.1.1' },
              { id: 3, title: '10.2.1.2' },
              { id: 4, title: '10.2.1.3' },
              { id: 5, title: '10.2.1.4' },
              { id: 6, title: '10.2.1.5' },
              { id: 7, title: '10.2.1.6' },
              { id: 8, title: '10.2.1.7' },
              { id: 9, title: '10.2.2' }
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '10.3.1' },
              { id: 2, title: '10.3.2' },
              { id: 3, title: '10.3.3' },
              { id: 4, title: '10.3.4' }
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '10.4.1' },
              { id: 2, title: '10.4.1.1' },
              { id: 3, title: '10.4.2' },
              { id: 4, title: '10.4.2.1' },
              { id: 5, title: '10.4.3' }
            ]
          },
          {
            id: 5,
            title: 'SUBREQ005',
            controls: [
              { id: 1, title: '10.5.1' }
            ]
          },
          {
            id: 6,
            title: 'SUBREQ006',
            controls: [
              { id: 1, title: '10.6.1' },
              { id: 2, title: '10.6.2' },
              { id: 3, title: '10.6.3' }
            ]
          },
          {
            id: 7,
            title: 'SUBREQ007',
            controls: [
              { id: 1, title: '10.7.1' },
              { id: 2, title: '10.7.2' },
              { id: 3, title: '10.7.3' }
            ]
          }
        ]
      },
      {
        id: 11,
        reqName: 'REQ0011',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '11.1.1' },
              { id: 2, title: '11.1.2' }
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '11.2.1' },
              { id: 2, title: '11.2.2' }
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '11.3.1' },
              { id: 2, title: '11.3.1.1' },
              { id: 3, title: '11.3.1.2' },
              { id: 4, title: '11.3.1.3' },
              { id: 5, title: '11.3.2' },
              { id: 6, title: '11.3.2.1' }
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '11.4.1' },
              { id: 2, title: '11.4.2' },
              { id: 3, title: '11.4.3' },
              { id: 4, title: '11.4.4' },
              { id: 5, title: '11.4.5' },
              { id: 6, title: '11.4.6' },
              { id: 7, title: '11.4.7' }
            ]
          },
          {
            id: 5,
            title: 'SUBREQ005',
            controls: [
              { id: 1, title: '11.5.1' },
              { id: 2, title: '11.5.1.1' },
              { id: 3, title: '11.5.2' }
            ]
          },
          {
            id: 6,
            title: 'SUBREQ006',
            controls: [
              { id: 1, title: '11.6.1' }
            ]
          }
        ]
      },
      {
        id: 12,
        reqName: 'REQ0012',
        subReq: [
          {
            id: 1,
            title: 'SUBREQ001',
            controls: [
              { id: 1, title: '12.1.1' },
              { id: 2, title: '12.1.2' },
              { id: 3, title: '12.1.3' },
              { id: 4, title: '12.1.4' }
            ]
          },
          {
            id: 2,
            title: 'SUBREQ002',
            controls: [
              { id: 1, title: '12.2.1' }
            ]
          },
          {
            id: 3,
            title: 'SUBREQ003',
            controls: [
              { id: 1, title: '12.3.1' },
              { id: 2, title: '12.3.2' },
              { id: 3, title: '12.3.3' },
              { id: 4, title: '12.3.4' }
            ]
          },
          {
            id: 4,
            title: 'SUBREQ004',
            controls: [
              { id: 1, title: '12.4.1' },
              { id: 2, title: '12.4.2' },
              { id: 3, title: '12.4.2.1' }
            ]
          },
          {
            id: 5,
            title: 'SUBREQ005',
            controls: [
              { id: 1, title: '12.5.1' },
              { id: 2, title: '12.5.2' },
              { id: 3, title: '12.5.2.1' },
              { id: 4, title: '12.5.3' }
            ]
          },
          {
            id: 6,
            title: 'SUBREQ006',
            controls: [
              { id: 1, title: '12.6.1' },
              { id: 2, title: '12.6.2' },
              { id: 3, title: '12.6.3' },
              { id: 4, title: '12.6.3.1' },
              { id: 5, title: '12.6.3.2' }
            ]
          },
          {
            id: 7,
            title: 'SUBREQ007',
            controls: [
              { id: 1, title: '12.7.1' }
            ]
          },
          {
            id: 8,
            title: 'SUBREQ008',
            controls: [
              { id: 1, title: '12.8.1' },
              { id: 2, title: '12.8.2' },
              { id: 3, title: '12.8.3' },
              { id: 4, title: '12.8.4' },
              { id: 5, title: '12.8.5' }
            ]
          },
          {
            id: 9,
            title: 'SUBREQ009',
            controls: [
              { id: 1, title: '12.9.1' },
              { id: 2, title: '12.9.2' }
            ]
          },
          {
            id: 10,
            title: 'SUBREQ010',
            controls: [
              { id: 1, title: '12.10.1' },
              { id: 2, title: '12.10.2' },
              { id: 3, title: '12.10.3' },
              { id: 4, title: '12.10.4' },
              { id: 5, title: '12.10.4.1' },
              { id: 6, title: '12.10.5' },
              { id: 7, title: '12.10.6' },
              { id: 8, title: '12.10.7' }
            ]
          }
        ]
      },
];
  
  export default reqConfig;
  