export const selectTeachers = state => state.teachers.items;
export const selectIsLoading = state => state.teachers.isLoading;
export const selectError = state => state.teachers.error;
export const selectFavorites = state => state.teachers.favorites;
export const selectTotalPages = state => state.teachers.totalPages;
export const selectPage = state => state.teachers.page;
export const selectHasMore = state => Boolean(state.teachers.hasMore);
