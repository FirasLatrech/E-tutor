import React, { useEffect, useState } from 'react';
import UserCard from './UserCard';
import SearchUser from './SearchUser';
import { useInstructorsQuery } from 'modules/shared/data/queries/instructor.query';
import {
  useCourseCreation,
} from 'modules/instructor/features/NewCourse/context/CourseCreationContext';
import { instructorType } from 'modules/instructor/types/CourseSteps.type';
import useAuthStore from 'modules/shared/store/useAuthStore';

function AddInstructor() {
  const [searchValue, setSearchValue] = useState('');
  const { Instructors } = useCourseCreation();
  const { user: User } = useAuthStore((state) => state);
  const { data, refetch, isFetching } = useInstructorsQuery({
    page: 1,
    limit: 5,
    search: searchValue,
    filters: '',
    sort: '',
  });

  useEffect(() => {
    refetch();
  }, [searchValue]);

  return (
    <div className="flex flex-col w-full gap-4 ">Instructors
      <h1 className="text-lg leading-5 text-gray-900 capitalize">
        {`Add Instructor (${Instructors?.length ?? 0})`}
      </h1>
      <div className="">
        <SearchUser
          data={data}
          isLoading={isFetching}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
        />
      </div>
      <div className="flex min-h-[9rem] items-start flex-wrap gap-4 w-full justify-start">
        {Instructors?.map((user: instructorType, index: number) => {
          if (
            Instructors?.some(
              (instructor) =>  user?.id == User?.id
            )
          )
            return;
          return (
            <div key={index} className="w-[30%]">
              <UserCard
                id={user?.id}
                username={user?.username}
                job="UI/UX Designer"
                pictureLink={null}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AddInstructor;
