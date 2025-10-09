import styled from "styled-components";
import { useEffect, useState } from "react";
import { fetchUserInfo, getAvatarUrl } from "../../services/arcgisAuth";
import SpinnerMini from "../../ui/SpinnerMini";

const StyledUserAvatar = styled.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
  font-weight: 500;
  font-size: 1.4rem;
  color: var(--color-grey-600);
`;

const Avatar = styled.img`
  display: block;
  width: 3.6rem;
  height: 3.6rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  outline: 2px solid var(--color-grey-100);
`;

function UserAvatar() {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserInfo(setUserInfo, setLoading);
  }, []);

  if (loading) return <SpinnerMini />;

  return (
    <StyledUserAvatar>
      {userInfo && (
        <>
          <Avatar
            src={getAvatarUrl(userInfo)}
            alt={`Avatar of ${userInfo.fullName || userInfo.username}`}
          />
          <span>{userInfo.fullName || userInfo.username}</span>
        </>
      )}
    </StyledUserAvatar>
  );
}

export default UserAvatar;
