import {
  IDirectChatLists,
  IDirectMessages,
  ISharedInfo,
} from "../types/directChats.types";

const mockAttachments = [
  {
    title: "vacation-photo.jpg",
    docUrl:
      "https://wallpapers.com/images/featured/sports-car-background-ybiazay5uj4y5r5p.webp",
  },
  {
    id: "att2",
    title: "project-brief.pdf",
    docUrl:
      "https://wallpapers.com/images/featured/sports-car-background-ybiazay5uj4y5r5p.webp",
  },
];

const directChatMock: IDirectChatLists[] = [
  {
    _id: "user123",
    username: "John Doe",
    profile:
      "https://as1.ftcdn.net/v2/jpg/06/76/82/52/1000_F_676825280_ETLiCCAIFBL6lgrPAnFxVVH61XU62ptz.jpg",
  },
  {
    _id: "user456",
    username: "Jane Smith",
    profile:
      "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
  },
  {
    _id: "user789",
    username: "Alice Johnson",
    profile:
      "https://as2.ftcdn.net/v2/jpg/08/28/55/93/1000_F_828559373_KPYSnTBvQ3nchS527jSHPQAUAkmzXiTM.jpg",
  },
];

export default directChatMock;

export const sharedInfo: ISharedInfo[] = [
  {
    message: "Hey, how's your day going?",
    attachments: [],
    messagedUserId: "user123",
    messageSeen: true,
    createdAt: new Date("2024-12-19T20:13:29.641+00:00"),
  },
  {
    message: "Pretty good! Check out these vacation photos!",
    attachments: [mockAttachments[0]],
    messagedUserId: "test_user",
    messageSeen: true,
    createdAt: new Date("2024-12-19T20:13:29.641+00:00"),
  },
  {
    message: "Those look amazing! Where was this taken?",
    attachments: [],
    messagedUserId: "user123",
    messageSeen: true,
    createdAt: new Date("2024-12-19T20:13:29.641+00:00"),
  },
  {
    message: "Here's the project brief we discussed earlier.",
    attachments: [mockAttachments[1]],
    messagedUserId: "test_user",
    messageSeen: false,
    createdAt: new Date("2024-12-19T20:13:29.641+00:00"),
  },
  {
    message: "Thanks, I'll take a look at it right away.",
    attachments: [],
    messagedUserId: "user123",
    messageSeen: false,
    createdAt: new Date("2024-12-19T20:13:29.641+00:00"),
  },
];

export const chatDataMock: IDirectMessages = {
  conversationId: "test_user/user123",
  sharedInfo: sharedInfo,
};
