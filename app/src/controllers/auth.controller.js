import sendResponse from "../../utils/response.js";
import { userLoginService } from "../services/auth.service.js";
import { userLoginSchema } from "../request/user.request.js";
const login = async (req, res) => {
  const body = req.body;
  console.log(body);

  if (body == undefined) {
    return sendResponse(
      res,
      422,
      "Validation error expected a body",
      false,
      null
    );
  }
  const { error } = userLoginSchema.validate(body, { abortEarly: false });
  if (error) {
    return sendResponse(
      res,
      400,
      "Validation error",
      false,
      error.details.map((err) => err.message)
    );
  }
  console.log("no validation error");
  try {
    console.log("hello reached");
    const data = await userLoginService(body.email, body.password);
    if (data.status) {
      return sendResponse(res, 200, "Login Successful", true, data.data);
    } else {
      return sendResponse(res, 400, "Bad Request", false, data.message);
    }
  } catch (error) {
    return sendResponse(res, 500, "Got unexpected error", error.message);
  }
};

export { login };
