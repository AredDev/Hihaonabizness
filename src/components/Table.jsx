import img from "../assets/images/profile_1.jpg";
import img1 from "../assets/images/profile_2.jpg";
import img2 from "../assets/images/profile_3.jpg";
import img3 from "../assets/images/profile_4.jpg";

const Table = () => {
  const data = [
    {
      name: "Emma Smith",
      job: "AI Coach",
      collab: "AI and deep learn",
      level: "Expert",
      date: "12.10.2025",
      time: "10:00.23s",
      img: img,
    },
    {
      name: "Sally Kely",
      job: "English teacher",
      collab: "English for IT",
      level: "Expert",
      date: "12.10.2025",
      time: "10:00.23s",
      img: img1,
    },
    {
      name: "Emma Smith",
      job: "Web Developer",
      collab: "Web development",
      level: "Beginner",
      date: "12.10.2025",
      time: "10:00.23s",
      img: img2,
    },
    {
      name: "William Hall",
      job: "Cybersecurity",
      collab: "Cybersecurity",
      level: "Expert",
      date: "12.10.2025",
      time: "10:00.23s",
      img: img3,
    },
  ];

  return (
    <div className="bg-[#f8f8f8] my-10 mx-4 sm:mx-10 md:mx-20 px-4 sm:px-6 md:px-10 py-10 rounded-3xl shadow-sm">
      <h1 className="text-start text-xl sm:text-2xl font-semibold text-gray-900 mb-8">
        Prochains rendez-vous avec <br />
        <span className="text-gray-700">nos Entrepreneur expérimentés</span>
      </h1>

      {/* ---- Tablette et Desktop ---- */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="text-xs uppercase text-gray-500 border-b">
            <tr>
              <th scope="col" className="px-6 py-3 font-semibold">
                Teacher’s name
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Collaboration
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Level
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Date
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Time
              </th>
              <th scope="col" className="px-6 py-3 font-semibold text-right"></th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr
                key={index}
                className="bg-white hover:bg-gray-50 border-b transition-all duration-200"
              >
                <td className="px-6 py-4 flex items-center gap-3">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{item.name}</div>
                    <div className="text-gray-500 text-xs">{item.job}</div>
                  </div>
                </td>

                <td className="px-6 py-4 text-gray-600">{item.collab}</td>
                <td className="px-6 py-4 text-gray-600 flex items-center gap-2">
                  <i className="fa-solid fa-signal text-gray-500"></i> {item.level}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <i className="fa-regular fa-calendar"></i>
                    {item.date}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <i className="fa-regular fa-clock"></i>
                    {item.time}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-gray-600">
                    <i className="fa-solid fa-ellipsis"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---- Version mobile (cartes) ---- */}
      <div className="sm:hidden flex flex-col gap-4">
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md px-4 py-4 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3 border-b pb-2">
              <img
                src={item.img}
                alt={item.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="text-gray-900 font-semibold">{item.name}</h3>
                <p className="text-xs text-gray-500">{item.job}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-gray-700 text-sm">
              <p>
                <span className="font-semibold">Collab:</span> {item.collab}
              </p>
              <p>
                <span className="font-semibold">Level:</span> {item.level}
              </p>
              <p className="flex items-center gap-2">
                <i className="fa-regular fa-calendar"></i> {item.date}
              </p>
              <p className="flex items-center gap-2">
                <i className="fa-regular fa-clock"></i> {item.time}
              </p>
            </div>

            <div className="text-right mt-2">
              <button className="text-gray-400 hover:text-gray-600">
                <i className="fa-solid fa-ellipsis"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Table;
