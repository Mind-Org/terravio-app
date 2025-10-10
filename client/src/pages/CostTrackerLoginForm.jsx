import { useState } from "react";
import styled from "styled-components";
import Button from "../ui/Button";
import Form from "../ui/Form";
import FormRowVertical from "../ui/FormRowVertical";
import { InputLogin } from "../ui/Input";
import SpinnerMini from "../ui/SpinnerMini";
import Heading from "../ui/Heading";
import usersData from "../data/terravio_user.json";

const LoginLayout = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 50rem;
  margin: 0 auto;
`;

function CostTrackerLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const user = usersData.users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        throw new Error("Invalid email or password");
      }

      localStorage.setItem("usersAuthCT", JSON.stringify(user));
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <LoginLayout>
      <Heading as="h2">Login to view Cost Tracker</Heading>
      <Heading as="h4">
        To View Cost Tracker Please ask your Administrator for credentials.
      </Heading>
      <Form onSubmit={handleSubmit}>
        <FormRowVertical label="Email address">
          <InputLogin
            type="email"
            id="users-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            required
          />
        </FormRowVertical>

        <FormRowVertical label="Password">
          <InputLogin
            type="password"
            id="users-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            required
          />
        </FormRowVertical>

        {error && (
          <FormRowVertical>
            <div style={{ color: "red", marginBottom: "1rem" }}>
              Error: {error}
            </div>
          </FormRowVertical>
        )}

        <FormRowVertical>
          <Button $size="large" disabled={isLoading}>
            {!isLoading ? "Log in" : <SpinnerMini />}
          </Button>
        </FormRowVertical>
      </Form>
    </LoginLayout>
  );
}

export default CostTrackerLoginForm;
