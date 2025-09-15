import { userSchema } from "../request/user.request.js";
import sendResponse from "../../utils/response.js";
import { createUserService, getUserDetails } from "../services/user.service.js";

const createUser = async (req, res) => {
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
  const { error } = userSchema.validate(body, { abortEarly: false });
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
    const user = await createUserService(body.name, body.email, body.password);
    return sendResponse(res, 201, "User created successfully", true, user);
  } catch (error) {
    return sendResponse(res, 500, "Got unexpected error", error.message);
  }
};

const meDetails = async (req, res) => {
  try {
    const user = await getUserDetails(req.user.id);

    return sendResponse(res, 200, "data fetched successfully", true, user);
  } catch (error) {
    console.error("Error in Me API: ", error);
    return sendResponse(res, 500, "Server error", false, null);
  }
};

export { createUser, meDetails };
