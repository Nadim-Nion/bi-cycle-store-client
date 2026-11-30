import { Button, Col, Row } from "antd";
import type { FieldValues, SubmitHandler } from "react-hook-form";
import PHForm from "../components/form/PHForm";
import PHInput from "../components/form/PHInput";
import { Navigate } from "react-router";

const defaultValues = {
  email: "johndoe@gmail.com",
  password: "securePass123",
};

const onSubmit: SubmitHandler<FieldValues> = (data) => {
  console.log(data);
  <Navigate to="/register" replace={true} />;
};

const Login = () => {
  return (
    <Row justify="center" align="middle" style={{ height: "100vh" }}>
      <Col xs={24} sm={18} md={12} lg={8} xl={6}>
        <h2>Welcome to Bi-Cycle Store. Please Login</h2>

        <PHForm onSubmit={onSubmit} defaultValues={defaultValues}>
          <PHInput type="email" name="email" label="Email" />
          <PHInput type="password" name="password" label="Password" />
          <Button type="primary" variant="outlined" htmlType="submit">
            Login
          </Button>
        </PHForm>
      </Col>
    </Row>
  );
};

export default Login;
