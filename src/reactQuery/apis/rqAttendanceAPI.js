import { useQuery, useMutation } from "@tanstack/react-query";
import { rqCreateRequest } from "./rqHttpsUtils";
import {
  RQ_POST_CLOCK_IN,
  RQ_POST_CLOCK_OUT,
  RQ_GET_ATTENDANCE,
} from "./constants";

export const RQClockInAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_clock_in"],
    mutationFn: ({ token, formData }) =>
      rqCreateRequest(RQ_POST_CLOCK_IN, formData, token, null),
    ...options,
  });
};

export const RQClockOutAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_clock_out"],
    mutationFn: ({ token, formData }) =>
      rqCreateRequest(RQ_POST_CLOCK_OUT, formData, token, null),
    ...options,
  });
};

export const RQGetAttendance = (role, id, token, options = {}) => {
  return useQuery({
    queryKey: ["rq_get_attendance", role, id, token],
    queryFn: ({ signal }) =>
      rqCreateRequest(RQ_GET_ATTENDANCE, null, token, { role, id }, signal),
    enabled: Boolean(role && id && token),
    ...options,
  });
};