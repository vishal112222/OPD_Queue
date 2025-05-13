const reqConfig = [
    {
        id: 1,
        reqName: 'Req-1',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-1.1',
            controls: [
              { id: 1, title: 'Control-1.1.1' },
              { id: 2, title: 'Control-1.1.2' }
            ]
          },
          {
            id: 2,
            title: 'Sub-req-1.2',
            controls: [
              { id: 1, title: 'Control-1.2.1' },
              { id: 2, title: 'Control-1.2.2' },
              { id: 3, title: 'Control-1.2.3' },
              { id: 4, title: 'Control-1.2.4' },
              { id: 5, title: 'Control-1.2.5' },
              { id: 6, title: 'Control-1.2.6' },
              { id: 7, title: 'Control-1.2.7' },
              { id: 8, title: 'Control-1.2.8' }
            ]
          },
          {
            id: 3,
            title: 'Sub-req-1.3',
            controls: [
              { id: 1, title: 'Control-1.3.1' },
              { id: 2, title: 'Control-1.3.2' },
              { id: 3, title: 'Control-1.3.3' },
            ]
          },
          {
            id: 4,
            title: 'Sub-req-1.4',
            controls: [
              { id: 1, title: 'Control-1.4.1' },
              { id: 2, title: 'Control-1.4.2' },
              { id: 3, title: 'Control-1.4.3' },
              { id: 4, title: 'Control-1.4.4' },
              { id: 5, title: 'Control-1.4.5' },
            ]
          },
          {
            id: 5,
            title: 'Sub-req-1.5',
            controls: [
              { id: 1, title: 'Control-1.5.1' },
            ]
          }
        ]
      },
      {
        id: 2,
        reqName: 'Req-2',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-2.1',
            controls: [
              { id: 1, title: 'Control-2.1.1' },
              { id: 2, title: 'Control-2.1.2' },
            ]
          },
          {
            id: 2,
            title: 'Sub-req-2.2',
            controls: [
              { id: 1, title: 'Control-2.2.1' },
              { id: 2, title: 'Control-2.2.2' },
              { id: 3, title: 'Control-2.2.3' },
              { id: 4, title: 'Control-2.2.4' },
              { id: 5, title: 'Control-2.2.5' },
              { id: 6, title: 'Control-2.2.6' },
              { id: 7, title: 'Control-2.2.7' },
            ]
          },
          {
            id: 3,
            title: 'Sub-req-2.3',
            controls: [
              { id: 1, title: 'Control-2.3.1' },
              { id: 2, title: 'Control-2.3.2' },
            ]
          }
        ]
      },
      {
        id: 3,
        reqName: 'Req-3',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-3.1',
            controls: [
              { id: 1, title: 'Control-3.1.1' },
              { id: 2, title: 'Control-3.1.2' }
            ]
          },
          {
            id: 2,
            title: 'Sub-req-3.2',
            controls: [
              { id: 1, title: 'Control-3.2.1' },
            ]
          },
          {
            id: 3,
            title: 'Sub-req-3.3',
            controls: [
              { id: 1, title: 'Control-3.3.1' },
              { id: 2, title: 'Control-3.3.1.1' },
              { id: 3, title: 'Control-3.3.1.2' },
              { id: 4, title: 'Control-3.3.1.3' },
              { id: 5, title: 'Control-3.3.2' },
              { id: 6, title: 'Control-3.3.3' },
            ]
          },
          {
            id: 4,
            title: 'Sub-req-3.4',
            controls: [
              { id: 1, title: 'Control-3.4.1' },
              { id: 2, title: 'Control-3.4.2' },
            ]
          },
          {
            id: 5,
            title: 'Sub-req-3.5',
            controls: [
              { id: 1, title: 'Control-3.5.1' },
              { id: 2, title: 'Control-3.5.1.1' },
              { id: 3, title: 'Control-3.5.1.2' },
              { id: 4, title: 'Control-3.5.1.3' },
            ]
          },
          {
            id: 6,
            title: 'Sub-req-3.6',
            controls: [
              { id: 1, title: 'Control-3.6.1' },
              { id: 2, title: 'Control-3.6.1.1' },
              { id: 3, title: 'Control-3.6.1.2' },
              { id: 4, title: 'Control-3.6.1.3' },
              { id: 5, title: 'Control-3.6.1.4' },
            ]
          },
          {
            id: 7,
            title: 'Sub-req-3.7',
            controls: [
              { id: 1, title: 'Control-3.7.1' },
              { id: 2, title: 'Control-3.7.2' },
              { id: 3, title: 'Control-3.7.3' },
              { id: 4, title: 'Control-3.7.4' },
              { id: 5, title: 'Control-3.7.5' },
              { id: 6, title: 'Control-3.7.6' },
              { id: 7, title: 'Control-3.7.7' },
              { id: 8, title: 'Control-3.7.8' },
              { id: 9, title: 'Control-3.7.9' },
            ]
          }
        ]
      },
      {
        id: 4,
        reqName: 'Req-4',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-4.1',
            controls: [
              { id: 1, title: 'Control-4.1.1' },
              { id: 2, title: 'Control-4.1.2' },
            ]
          },
          {
            id: 2,
            title: 'Sub-req-4.2',
            controls: [
              { id: 1, title: 'Control-4.2.1' },
              { id: 2, title: 'Control-4.2.1.1' },
              { id: 3, title: 'Control-4.2.1.2' },
              { id: 4, title: 'Control-4.2.2' },
            ]
          },
        ]
      },
      {
        id: 5,
        reqName: 'Req-5',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-5.1',
            controls: [
              { id: 1, title: 'Control-5.1.1' },
              { id: 2, title: 'Control-5.1.2' },
            ]
          },
          {
            id: 2,
            title: 'Sub-req-5.2',
            controls: [
              { id: 1, title: 'Control-5.2.1' },
              { id: 2, title: 'Control-5.2.2' },
              { id: 3, title: 'Control-5.2.3' },
              { id: 4, title: 'Control-5.2.3.1' },
            ]
          },
          {
            id: 3,
            title: 'Sub-req-5.3',
            controls: [
              { id: 1, title: 'Control-5.3.1' },
              { id: 2, title: 'Control-5.3.2' },
              { id: 3, title: 'Control-5.3.2.1' },
              { id: 4, title: 'Control-5.3.3' },
              { id: 4, title: 'Control-5.3.4' },
              { id: 4, title: 'Control-5.3.5' },
            ]
          },
          {
            id: 4,
            title: 'Sub-req-5.4',
            controls: [
              { id: 1, title: 'Control-5.4.1' },
            ]
          },
        ]
      },
      {
        id: 6,
        reqName: 'Req-6',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-6.1',
            controls: [
              { id: 1, title: 'Control-6.1.1' },
              { id: 2, title: 'Control-6.1.2' },
            ]
          },
          {
            id: 2,
            title: 'Sub-req-6.1',
            controls: [
              { id: 1, title: 'Control-6.2.1' },
              { id: 2, title: 'Control-6.2.2' },
              { id: 3, title: 'Control-6.2.3' },
              { id: 4, title: 'Control-6.2.3.1' },
              { id: 5, title: 'Control-6.2.4' },
            ]
          },
          {
            id: 3,
            title: 'Sub-req-6.3',
            controls: [
              { id: 1, title: 'Control-6.3.1' },
              { id: 2, title: 'Control-6.3.2' },
              { id: 3, title: 'Control-6.3.3' },
            ]
          },
          {
            id: 4,
            title: 'Sub-req-6.4',
            controls: [
              { id: 1, title: 'Control-6.4.1' },
              { id: 2, title: 'Control-6.4.2' },
              { id: 3, title: 'Control-6.4.3' },
            ]
          },
          {
            id: 5,
            title: 'Sub-req-6.5',
            controls: [
              { id: 1, title: 'Control-6.5.1' },
              { id: 2, title: 'Control-6.5.2' },
              { id: 3, title: 'Control-6.5.3' },
              { id: 4, title: 'Control-6.5.4' },
              { id: 5, title: 'Control-6.5.5' },
              { id: 5, title: 'Control-6.5.6' },
            ]
          },
        ]
      },
      {
        id: 7,
        reqName: 'Req-7',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-7.1',
            controls: [
              { id: 1, title: 'Control-7.1.1' },
              { id: 2, title: 'Control-7.1.2' },
            ]
          },
          {
            id: 2,
            title: 'Sub-req-7.2',
            controls: [
              { id: 1, title: 'Control-7.2.1' },
              { id: 2, title: 'Control-7.2.2' },
              { id: 3, title: 'Control-7.2.3' },
              { id: 4, title: 'Control-7.2.4' },
              { id: 5, title: 'Control-7.2.5' },
              { id: 6, title: 'Control-7.2.5.1' },
              { id: 7, title: 'Control-7.2.6' },
            ]
          },
          {
            id: 3,
            title: 'Sub-req-7.3',
            controls: [
              { id: 1, title: 'Control-7.3.1' },
              { id: 2, title: 'Control-7.3.2' },
              { id: 3, title: 'Control-7.3.3' },
            ]
          },
        ]
      },
      {
        id: 8,
        reqName: 'Req-8',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-8.1',
            controls: [
              { id: 1, title: 'Control-8.1.1' },
              { id: 2, title: 'Control-8.1.2' },
            ]
          },
          {
            id: 2,
            title: 'Sub-req-8.2',
            controls: [
              { id: 1, title: 'Control-8.2.1' },
              { id: 2, title: 'Control-8.2.2' },
              { id: 3, title: 'Control-8.2.3' },
              { id: 4, title: 'Control-8.2.4' },
              { id: 5, title: 'Control-8.2.5' },
              { id: 6, title: 'Control-8.2.6' },
              { id: 7, title: 'Control-8.2.7' },
              { id: 8, title: 'Control-8.2.8' },
            ]
          },
          {
            id: 3,
            title: 'Sub-req-8.3',
            controls: [
              { id: 1, title: 'Control-8.3.1' },
              { id: 2, title: 'Control-8.3.2' },
              { id: 3, title: 'Control-8.3.3' },
              { id: 4, title: 'Control-8.3.4' },
              { id: 5, title: 'Control-8.3.5' },
              { id: 6, title: 'Control-8.3.6' },
              { id: 7, title: 'Control-8.3.7' },
              { id: 8, title: 'Control-8.3.8' },
              { id: 9, title: 'Control-8.3.9' },
              { id: 10, title: 'Control-8.3.10' },
              { id: 11, title: 'Control-8.3.10.1' },
              { id: 12, title: 'Control-8.3.11' },
            ]
          },
          {
            id: 4,
            title: 'Sub-req-8.4',
            controls: [
              { id: 1, title: 'Control-8.4.1' },
              { id: 2, title: 'Control-8.4.2' },
              { id: 3, title: 'Control-8.4.3' },
            ]
          },
          {
            id: 5,
            title: 'Sub-req-8.5',
            controls: [
              { id: 1, title: 'Control-8.5.1' },
            ]
          },
          {
            id: 6,
            title: 'Sub-req-8.6',
            controls: [
              { id: 1, title: 'Control-8.6.1' },
              { id: 2, title: 'Control-8.6.2' },
              { id: 3, title: 'Control-8.6.3' },
            ]
          },
        ]
      },
      {
        id: 9,
        reqName: 'Req-9',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-9.1',
            controls: [
              { id: 1, title: 'Control-9.1.1' },
              { id: 2, title: 'Control-9.1.2' }
            ]
          },
          {
            id: 2,
            title: 'Sub-req-9.2',
            controls: [
              { id: 1, title: 'Control-9.2.1' },
              { id: 2, title: 'Control-9.2.1.1' },
              { id: 3, title: 'Control-9.2.2' },
              { id: 4, title: 'Control-9.2.3' },
              { id: 5, title: 'Control-9.2.4' }
            ]
          },
          {
            id: 3,
            title: 'Sub-req-9.3',
            controls: [
              { id: 1, title: 'Control-9.3.1' },
              { id: 2, title: 'Control-9.3.1.1' },
              { id: 3, title: 'Control-9.3.2' },
              { id: 4, title: 'Control-9.3.3' },
              { id: 5, title: 'Control-9.3.4' }
            ]
          },
          {
            id: 4,
            title: 'Sub-req-9.4',
            controls: [
              { id: 1, title: 'Control-9.4.1' },
              { id: 2, title: 'Control-9.4.1.1' },
              { id: 3, title: 'Control-9.4.1.2' },
              { id: 4, title: 'Control-9.4.2' },
              { id: 5, title: 'Control-9.4.3' },
              { id: 6, title: 'Control-9.4.4' },
              { id: 7, title: 'Control-9.4.5' },
              { id: 8, title: 'Control-9.4.5.1' },
              { id: 9, title: 'Control-9.4.6' },
              { id: 10, title: 'Control-9.4.7' }
            ]
          },
          {
            id: 5,
            title: 'Sub-req-9.5',
            controls: [
              { id: 1, title: 'Control-9.5.1' },
              { id: 2, title: 'Control-9.5.1.1' },
              { id: 3, title: 'Control-9.5.1.2' },
              { id: 4, title: 'Control-9.5.1.2.1' },
              { id: 5, title: 'Control-9.5.1.3' }
            ]
          }
        ]
      },
      {
        id: 10,
        reqName: 'Req-10',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-10.1',
            controls: [
              { id: 1, title: 'Control-10.1.1' },
              { id: 2, title: 'Control-10.1.2' }
            ]
          },
          {
            id: 2,
            title: 'Sub-req-10.2',
            controls: [
              { id: 1, title: 'Control-10.2.1' },
              { id: 2, title: 'Control-10.2.1.1' },
              { id: 3, title: 'Control-10.2.1.2' },
              { id: 4, title: 'Control-10.2.1.3' },
              { id: 5, title: 'Control-10.2.1.4' },
              { id: 6, title: 'Control-10.2.1.5' },
              { id: 7, title: 'Control-10.2.1.6' },
              { id: 8, title: 'Control-10.2.1.7' },
              { id: 9, title: 'Control-10.2.2' }
            ]
          },
          {
            id: 3,
            title: 'Sub-req-10.3',
            controls: [
              { id: 1, title: 'Control-10.3.1' },
              { id: 2, title: 'Control-10.3.2' },
              { id: 3, title: 'Control-10.3.3' },
              { id: 4, title: 'Control-10.3.4' }
            ]
          },
          {
            id: 4,
            title: 'Sub-req-10.4',
            controls: [
              { id: 1, title: 'Control-10.4.1' },
              { id: 2, title: 'Control-10.4.1.1' },
              { id: 3, title: 'Control-10.4.2' },
              { id: 4, title: 'Control-10.4.2.1' },
              { id: 5, title: 'Control-10.4.3' }
            ]
          },
          {
            id: 5,
            title: 'Sub-req-10.5',
            controls: [
              { id: 1, title: 'Control-10.5.1' }
            ]
          },
          {
            id: 6,
            title: 'Sub-req-10.6',
            controls: [
              { id: 1, title: 'Control-10.6.1' },
              { id: 2, title: 'Control-10.6.2' },
              { id: 3, title: 'Control-10.6.3' }
            ]
          },
          {
            id: 7,
            title: 'Sub-req-10.7',
            controls: [
              { id: 1, title: 'Control-10.7.1' },
              { id: 2, title: 'Control-10.7.2' },
              { id: 3, title: 'Control-10.7.3' }
            ]
          }
        ]
      },
      {
        id: 11,
        reqName: 'Req-11',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-11.1',
            controls: [
              { id: 1, title: 'Control-11.1.1' },
              { id: 2, title: 'Control-11.1.2' }
            ]
          },
          {
            id: 2,
            title: 'Sub-req-11.2',
            controls: [
              { id: 1, title: 'Control-11.2.1' },
              { id: 2, title: 'Control-11.2.2' }
            ]
          },
          {
            id: 3,
            title: 'Sub-req-11.3',
            controls: [
              { id: 1, title: 'Control-11.3.1' },
              { id: 2, title: 'Control-11.3.1.1' },
              { id: 3, title: 'Control-11.3.1.2' },
              { id: 4, title: 'Control-11.3.1.3' },
              { id: 5, title: 'Control-11.3.2' },
              { id: 6, title: 'Control-11.3.2.1' }
            ]
          },
          {
            id: 4,
            title: 'Sub-req-11.4',
            controls: [
              { id: 1, title: 'Control-11.4.1' },
              { id: 2, title: 'Control-11.4.2' },
              { id: 3, title: 'Control-11.4.3' },
              { id: 4, title: 'Control-11.4.4' },
              { id: 5, title: 'Control-11.4.5' },
              { id: 6, title: 'Control-11.4.6' },
              { id: 7, title: 'Control-11.4.7' }
            ]
          },
          {
            id: 5,
            title: 'Sub-req-11.5',
            controls: [
              { id: 1, title: 'Control-11.5.1' },
              { id: 2, title: 'Control-11.5.1.1' },
              { id: 3, title: 'Control-11.5.2' }
            ]
          },
          {
            id: 6,
            title: 'Sub-req-11.6',
            controls: [
              { id: 1, title: 'Control-11.6.1' }
            ]
          }
        ]
      },
      {
        id: 12,
        reqName: 'Req-12',
        subReq: [
          {
            id: 1,
            title: 'Sub-req-12.1',
            controls: [
              { id: 1, title: 'Control-12.1.1' },
              { id: 2, title: 'Control-12.1.2' },
              { id: 3, title: 'Control-12.1.3' },
              { id: 4, title: 'Control-12.1.4' }
            ]
          },
          {
            id: 2,
            title: 'Sub-req-12.2',
            controls: [
              { id: 1, title: 'Control-12.2.1' }
            ]
          },
          {
            id: 3,
            title: 'Sub-req-12.3',
            controls: [
              { id: 1, title: 'Control-12.3.1' },
              { id: 2, title: 'Control-12.3.2' },
              { id: 3, title: 'Control-12.3.3' },
              { id: 4, title: 'Control-12.3.4' }
            ]
          },
          {
            id: 4,
            title: 'Sub-req-12.4',
            controls: [
              { id: 1, title: 'Control-12.4.1' },
              { id: 2, title: 'Control-12.4.2' },
              { id: 3, title: 'Control-12.4.2.1' }
            ]
          },
          {
            id: 5,
            title: 'Sub-req-12.5',
            controls: [
              { id: 1, title: 'Control-12.5.1' },
              { id: 2, title: 'Control-12.5.2' },
              { id: 3, title: 'Control-12.5.2.1' },
              { id: 4, title: 'Control-12.5.3' }
            ]
          },
          {
            id: 6,
            title: 'Sub-req-12.6',
            controls: [
              { id: 1, title: 'Control-12.6.1' },
              { id: 2, title: 'Control-12.6.2' },
              { id: 3, title: 'Control-12.6.3' },
              { id: 4, title: 'Control-12.6.3.1' },
              { id: 5, title: 'Control-12.6.3.2' }
            ]
          },
          {
            id: 7,
            title: 'Sub-req-12.7',
            controls: [
              { id: 1, title: 'Control-12.7.1' }
            ]
          },
          {
            id: 8,
            title: 'Sub-req-12.8',
            controls: [
              { id: 1, title: 'Control-12.8.1' },
              { id: 2, title: 'Control-12.8.2' },
              { id: 3, title: 'Control-12.8.3' },
              { id: 4, title: 'Control-12.8.4' },
              { id: 5, title: 'Control-12.8.5' }
            ]
          },
          {
            id: 9,
            title: 'Sub-req-12.9',
            controls: [
              { id: 1, title: 'Control-12.9.1' },
              { id: 2, title: 'Control-12.9.2' }
            ]
          },
          {
            id: 10,
            title: 'Sub-req-12.10',
            controls: [
              { id: 1, title: 'Control-12.10.1' },
              { id: 2, title: 'Control-12.10.2' },
              { id: 3, title: 'Control-12.10.3' },
              { id: 4, title: 'Control-12.10.4' },
              { id: 5, title: 'Control-12.10.4.1' },
              { id: 6, title: 'Control-12.10.5' },
              { id: 7, title: 'Control-12.10.6' },
              { id: 8, title: 'Control-12.10.7' }
            ]
          }
        ]
      },
]

export default reqConfig;