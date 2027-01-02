import { useMutation } from "@tanstack/react-query";
import { rqCreateRequest } from "./rqHttpsUtils";
import {
  RQ_POST_ADMISSION,
  RQ_POST_EXAM_FORM,
  RQ_POST_FEE_PAYMENT,
} from "./constants";

export const RQSubmitAdmissionAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_admission"],
    mutationFn: ({ token, formData }) =>
      rqCreateRequest(RQ_POST_ADMISSION, formData, token, null),
    ...options,
  });
};

export const RQSubmitExamFormAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_exam_form"],
    mutationFn: ({ token, formData }) =>
      rqCreateRequest(RQ_POST_EXAM_FORM, formData, token, null),
    ...options,
  });
};

export const RQSubmitFeePaymentAPI = (options = {}) => {
  return useMutation({
    mutationKey: ["rq_post_fee_payment"],
    mutationFn: ({ token, formData }) =>
      rqCreateRequest(RQ_POST_FEE_PAYMENT, formData, token, null),
    ...options,
  });
};