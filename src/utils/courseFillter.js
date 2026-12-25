export const applyFilters = (courses, searchValue, typeValue) => {
  const filteredCoursesFromSearch = courses.filter((course) =>
    course.title.toLowerCase().includes(searchValue.toLowerCase()),
  );

  const filteredCoursesFromSelect = filteredCoursesFromSearch.filter(
    (course) => {
      if (typeValue === "free") {
        return (course.price ?? 0) === 0;
      }

      if (typeValue === "paid") {
        return (course.price ?? 0) > 0;
      }

      return true;
    },
  );

  return filteredCoursesFromSelect;
};
