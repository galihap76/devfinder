function Card({ data }) {
  return (
    <div className="md:w-150 max-w-screen mr-5 ml-5 border md:mx-auto mt-10 mb-5 rounded-lg shadow-sm bg-gray-800 border-gray-700">
      <a href="#">
        <img
          className="rounded-full w-50 h-50 mt-5 mx-auto"
          src={data.avatar_url}
          alt="Image"
        />
      </a>
      <div className="p-5">
        <a href="#">
          <h5 className="mb-2 text-2xl text-center font-bold tracking-tight text-gray-900 dark:text-white">
            {data.name}
          </h5>
        </a>

        <div className="flex flex-row justify-center text-white mb-3 mt-3">
          <i className="bi bi-people mr-1"></i>
          <span>{data.followers} Followers</span>

          <i className="bi bi-person-plus mr-1 ml-3"></i>
          <span>{data.following} Following</span>
        </div>

        <p className="font-normal text-gray-700 text-center dark:text-gray-400">
          {data.bio}
        </p>

        <div className="mt-6 text-center">
          <a
            href={data.html_url}
            className="text-dark bg-white hover:bg-gray-200 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 "
            target="_blank"
          >
            Visit
          </a>
        </div>
      </div>
    </div>
  );
}

export default Card;
