import { useState } from "react";
import styled from "styled-components";
import { HiOutlineBell as Bell } from "react-icons/hi";

const NotificationWrapper = styled.div`
  position: relative;
  cursor: pointer;
`;

const NotificationIcon = styled.div`
  position: relative;
  cursor: pointer;

  svg {
    width: 24px;
    height: 24px;
    color: var(--color-grey-600);
    vertical-align: middle;
  }

  /* Red dot for unread notifications */
  &::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 8px;
    height: 8px;
    background-color: red;
    border-radius: 50%;
    display: ${(props) => (props.$hasNotification ? "block" : "none")};
  }
`;

const NotificationDropdown = styled.div`
  position: absolute;
  top: 4.5rem;
  width: 280px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  display: ${(props) => (props.$isVisible ? "block" : "none")};
  z-index: 10;
`;

const NotificationHeader = styled.div`
  font-size: 16px;
  font-weight: bold;
  border-bottom: 1px solid #ddd;
  padding-bottom: 8px;
  margin-bottom: 10px;
  text-align: left;
`;

const NotificationList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const NotificationItem = styled.li`
  display: flex;
  align-items: center;
  padding: 8px;
  border-radius: 5px;
  transition: background 0.2s;
  cursor: pointer;

  &:hover {
    background: #f5f5f5;
  }

  p {
    font-size: 11px;
    color: black;
  }
`;

function NotificationBell() {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      message:
        "Job_pack_id: #123456789 with Licensed No: 123577577 will expires in 2 weeks from today.",
    },
    {
      id: 2,
      message:
        "Job_pack_id: #123456789 with Licensed No: 123577577 is expiring on Licensed Exp. Date /02/2025",
    },
    {
      id: 3,
      message: "Job_pack_id: #123456789 with Licensed No: 123577577 is expired",
    },
  ];
  return (
    <NotificationWrapper>
      <NotificationIcon
        onClick={() => setShowNotifications(!showNotifications)}
        $hasNotification={notifications.length > 0}
      >
        <Bell />
      </NotificationIcon>

      {/* Notification Dropdown */}
      <NotificationDropdown $isVisible={showNotifications}>
        <NotificationHeader>Notifications</NotificationHeader>
        <NotificationList>
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <NotificationItem key={notif.id}>
                <p>{notif.message}</p>
              </NotificationItem>
            ))
          ) : (
            <p style={{ textAlign: "center", color: "gray" }}>
              No new notifications
            </p>
          )}
        </NotificationList>
      </NotificationDropdown>
    </NotificationWrapper>
  );
}

export default NotificationBell;
