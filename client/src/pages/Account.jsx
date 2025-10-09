import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import { fetchUserInfo, getAvatarUrl } from "../services/arcgisAuth";
import Spinner from "../ui/Spinner";

const UserInfoCard = styled.div`
  background-color: var(--color-grey-0);
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const InfoRow = styled.div`
  display: flex;
  margin-bottom: 1rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.8rem;
  font-size: 1.2rem;

  &:last-child {
    border-bottom: none;
  }
`;

const Label = styled.div`
  font-weight: 600;
  width: 150px;
  color: #666;
`;

const Value = styled.div`
  flex: 1;
`;

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const Avatar = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 1.5rem;
  border: 3px solid #f0f0f0;
  background-color: var(--color-grey-0);
`;

const UserName = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
`;

function Account() {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserInfo(setUserInfo, setLoading, navigate);
  }, [navigate]);

  if (loading) return <Spinner />;

  return (
    <>
      <Heading as="h1">ArcGIS User Information</Heading>

      {userInfo && (
        <Row>
          <UserInfoCard>
            <ProfileHeader>
              <Avatar
                src={getAvatarUrl(userInfo)}
                alt={userInfo.fullName || userInfo.username}
              />
              <div>
                <UserName>{userInfo.fullName}</UserName>
                <div>{userInfo.username}</div>
              </div>
            </ProfileHeader>

            <InfoRow>
              <Label>Username:</Label>
              <Value>{userInfo.username}</Value>
            </InfoRow>

            <InfoRow>
              <Label>Full Name:</Label>
              <Value>{userInfo.fullName}</Value>
            </InfoRow>

            <InfoRow>
              <Label>Email:</Label>
              <Value>{userInfo.email}</Value>
            </InfoRow>

            <InfoRow>
              <Label>Organization:</Label>
              <Value>{userInfo.orgId}</Value>
            </InfoRow>

            {userInfo.role && (
              <InfoRow>
                <Label>Role:</Label>
                <Value>{userInfo.role}</Value>
              </InfoRow>
            )}

            {userInfo.created && (
              <InfoRow>
                <Label>Member Since:</Label>
                <Value>{new Date(userInfo.created).toLocaleDateString()}</Value>
              </InfoRow>
            )}
          </UserInfoCard>
        </Row>
      )}
    </>
  );
}

export default Account;
