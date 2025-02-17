import { ICallLists } from "../types/calls.types";

const formatCallTime = (startTime: Date, endTime: Date): string => {
  const diff = (endTime.getTime() - startTime.getTime()) / 1000;
  const hours = Math.floor(diff / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = Math.floor(diff % 60);
  return `${hours} hr ${minutes} min ${seconds} sec`;
};

export const callsMock: ICallLists[] = [
  {
    _id: "call1",
    caller: {
      callerId: "test_user",
      callerName: "John Doe",
      callerProfile: "https://as1.ftcdn.net/v2/jpg/06/76/82/52/1000_F_676825280_ETLiCCAIFBL6lgrPAnFxVVH61XU62ptz.jpg",
    },
    recipient: {
      recipientId: "user123",
      recipientName: "Jane Smith",
      recipientProfile: "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
    },
    callStatus: "missed",
    mediaType: "audio",
    callTime: formatCallTime(new Date("2024-12-19T20:13:29.641+00:00"), new Date("2024-12-19T20:15:29.641+00:00")),
    startTime: new Date("2024-12-19T20:13:29.641+00:00"),
    endTime: new Date("2024-12-19T20:15:29.641+00:00"),
  },
  {
    _id: "call2",
    caller: {
      callerId: "user123",
      callerName: "Jane Smith",
      callerProfile: "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
    },
    recipient: {
      recipientId: "test_user",
      recipientName: "John Doe",
      recipientProfile: "https://as1.ftcdn.net/v2/jpg/06/76/82/52/1000_F_676825280_ETLiCCAIFBL6lgrPAnFxVVH61XU62ptz.jpg",
    },
    callStatus: "answered",
    mediaType: "video",
    callTime: formatCallTime(new Date("2024-12-19T18:45:00.641+00:00"), new Date("2024-12-19T19:00:00.641+00:00")),
    startTime: new Date("2024-12-19T18:45:00.641+00:00"),
    endTime: new Date("2024-12-19T19:00:00.641+00:00"),
  },
  {
    _id: "call3",
    caller: {
      callerId: "test_user",
      callerName: "John Doe",
      callerProfile: "https://as2.ftcdn.net/v2/jpg/08/28/55/93/1000_F_828559373_KPYSnTBvQ3nchS527jSHPQAUAkmzXiTM.jpg",
    },
    recipient: {
      recipientId: "user123",
      recipientName: "Jane Smith",
      recipientProfile: "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
    },
    callStatus: "declined",
    mediaType: "audio",
    callTime: formatCallTime(new Date("2024-12-19T17:30:15.641+00:00"), new Date("2024-12-19T17:45:15.641+00:00")),
    startTime: new Date("2024-12-19T17:30:15.641+00:00"),
    endTime: new Date("2024-12-19T17:45:15.641+00:00"),
  },
  {
    _id: "call4",
    caller: {
      callerId: "test_user",
      callerName: "John Doe",
      callerProfile: "https://as2.ftcdn.net/v2/jpg/08/28/55/93/1000_F_828559373_KPYSnTBvQ3nchS527jSHPQAUAkmzXiTM.jpg",
    },
    recipient: {
      recipientId: "user123",
      recipientName: "Jane Smith",
      recipientProfile: "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
    },
    callStatus: "answered",
    mediaType: "video",
    callTime: formatCallTime(new Date("2024-12-19T16:00:00.641+00:00"), new Date("2024-12-19T16:30:00.641+00:00")),
    startTime: new Date("2024-12-19T16:00:00.641+00:00"),
    endTime: new Date("2024-12-19T16:30:00.641+00:00"),
  },
  {
    _id: "call5",
    caller: {
      callerId: "test_user",
      callerName: "John Doe",
      callerProfile: "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
    },
    recipient: {
      recipientId: "user124",
      recipientName: "John Doe",
      recipientProfile: "https://as1.ftcdn.net/v2/jpg/06/76/82/52/1000_F_676825280_ETLiCCAIFBL6lgrPAnFxVVH61XU62ptz.jpg",
    },
    callStatus: "answered",
    mediaType: "audio",
    callTime: formatCallTime(new Date("2024-12-20T10:00:00.641+00:00"), new Date("2024-12-20T10:30:00.641+00:00")),
    startTime: new Date("2024-12-20T10:00:00.641+00:00"),
    endTime: new Date("2024-12-20T10:30:00.641+00:00"),
  },
  {
    _id: "call6",
    caller: {
      callerId: "user124",
      callerName: "John Doe",
      callerProfile: "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
    },
    recipient: {
      recipientId: "test_user",
      recipientName: "John Doe",
      recipientProfile: "https://as1.ftcdn.net/v2/jpg/06/76/82/52/1000_F_676825280_ETLiCCAIFBL6lgrPAnFxVVH61XU62ptz.jpg",
    },
    callStatus: "missed",
    mediaType: "video",
    callTime: formatCallTime(new Date("2024-12-20T12:00:00.641+00:00"), new Date("2024-12-20T12:15:00.641+00:00")),
    startTime: new Date("2024-12-20T12:00:00.641+00:00"),
    endTime: new Date("2024-12-20T12:15:00.641+00:00"),
  },
];
