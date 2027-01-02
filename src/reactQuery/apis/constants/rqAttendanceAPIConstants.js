export const RQ_POST_CLOCK_IN = {
  url: "attendance/clock-in",
  method: "POST",
  auth: true,
};

export const RQ_POST_CLOCK_OUT = {
  url: "attendance/clock-out",
  method: "POST",
  auth: true,
};

export const RQ_GET_ATTENDANCE = {
  url: "attendance/<%= role %>/<%= id %>",
  method: "GET",
  auth: true,
};