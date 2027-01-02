// auth: false -> no Bearer token needed
export const RQ_POST_LOGIN = {
  url: "auth/login",
  method: "POST",
  auth: false,
};

export const RQ_POST_REGISTER = {
  url: "auth/register",
  method: "POST",
  auth: false,
};

export const RQ_POST_SEND_OTP = {
  url: "auth/send-otp?email=<%= email %>",
  method: "POST",
  auth: false,
};

export const RQ_POST_VERIFY_OTP = {
  url: "auth/verify-otp",
  method: "POST",
  auth: false,
};

//auth: true -> attaches Bearer token
export const RQ_GET_USER_BY_ID = {
  url: "auth/users/<%= id %>",
  method: "GET",
  auth: true,
};

export const RQ_GET_PENDING_USERS = {
  url: "auth/pending-users",
  method: "GET",
  auth: true,
};

export const RQ_GET_APPROVED_USERS = {
  url: "auth/approved-users",
  method: "GET",
  auth: true,
};

export const RQ_PUT_UPDATE_USER_STATUS = {
  url: "auth/<%= status %>/<%= userId %>",
  method: "PUT",
  auth: true,
};