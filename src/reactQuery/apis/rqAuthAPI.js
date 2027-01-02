import { useQuery, useMutation } from "@tanstack/react-query";
import { rqCreateRequest } from "./rqHttpsUtils";
import {
  RQ_POST_LOGIN,
  RQ_POST_REGISTER,
  RQ_POST_SEND_OTP,
  RQ_POST_VERIFY_OTP,
  RQ_GET_USER_BY_ID,
  RQ_GET_PENDING_USERS,
  RQ_GET_APPROVED_USERS,
  RQ_PUT_UPDATE_USER_STATUS,
} from "./constants";

export const RQLoginAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_login"],
    mutationFn: ({ formData }) =>
      rqCreateRequest(RQ_POST_LOGIN, formData, null, null),
    ...options,
  });
};

export const RQRegisterAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_register"],
    mutationFn: ({ formData }) =>
      rqCreateRequest(RQ_POST_REGISTER, formData, null, null),
    ...options,
  });
};

export const RQSendOtpAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_send_otp"],
    mutationFn: ({ email }) =>
      rqCreateRequest(RQ_POST_SEND_OTP, null, null, {
        email: encodeURIComponent(email),
      }),
    ...options,
  });
};

export const RQVerifyOtpAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_verify_otp"],
    mutationFn: ({ formData }) =>
      rqCreateRequest(RQ_POST_VERIFY_OTP, formData, null, null),
    ...options,
  });
};

export const RQUpdateUserStatusAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_put_update_user_status"],
    mutationFn: ({ token, status, userId, formData }) =>
      rqCreateRequest(RQ_PUT_UPDATE_USER_STATUS, formData, token, {
        status,
        userId,
      }),
    ...options,
  });
};


export const RQGetUserById = (id, token, options = {}) => {
  return useQuery({
    queryKey: ["rq_get_user_by_id", id, token],
    queryFn: ({ signal }) =>
      rqCreateRequest(RQ_GET_USER_BY_ID, null, token, { id }, signal),
    enabled: Boolean(id && token),
    ...options,
  });
};

export const RQGetPendingUsers = (token, options = {}) => {
  return useQuery({
    queryKey: ["rq_get_pending_users", token],
    queryFn: ({ signal }) =>
      rqCreateRequest(RQ_GET_PENDING_USERS, null, token, null, signal),
    enabled: Boolean(token),
    ...options,
  });
};

export const RQGetApprovedUsers = (token, options = {}) => {
  return useQuery({
    queryKey: ["rq_get_approved_users", token],
    queryFn: ({ signal }) =>
      rqCreateRequest(RQ_GET_APPROVED_USERS, null, token, null, signal),
    enabled: Boolean(token),
    ...options,
  });
};