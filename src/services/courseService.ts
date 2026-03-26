import { apiClient } from './apiClient';
import type {
  CourseSearchParams,
  CreateCoursePayload,
  UpdateCoursePayload,
  AddLecturePayload,
} from '@/types';

export const courseService = {
  getPublished: () =>
    apiClient.get('/course/published'),

  search: (params: CourseSearchParams) =>
    apiClient.get('/course/search', { params }),

  getCourseById: (courseId: string) =>
    apiClient.get(`/course/c/${courseId}`),

  getLectures: (courseId: string) =>
    apiClient.get(`/course/c/${courseId}/lectures`),

  getMyCourses: () =>
    apiClient.get('/course'),

  createCourse: (payload: CreateCoursePayload) => {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined) formData.append(key, value as any);
    });

    return apiClient.post('/course', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  updateCourse: (courseId: string, payload: UpdateCoursePayload) => {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined) formData.append(key, value as any);
    });

    return apiClient.patch(`/course/c/${courseId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  addLecture: (courseId: string, payload: AddLecturePayload) => {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined) formData.append(key, value as any);
    });

    return apiClient.post(`/course/c/${courseId}/lectures`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};