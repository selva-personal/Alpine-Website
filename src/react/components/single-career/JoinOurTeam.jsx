const JoinOurTeam = ({ joinDynamicTeamData }) => {
  return (
    <div>
      <ul className="grid lg:grid-cols-4 sm:grid-cols-2 gap-8">
        {joinDynamicTeamData?.map((item) => (
          <li key={item.id} className="flex flex-col items-center text-center gap-3">
            {/* IMAGE */}
            <div>
              <img
                src={item.image}
                alt={item.title}
                width={250} // Adjust to match your design
                height={250} // Adjust to match your design
                className="min-h-[250px] max-h-[250px] w-[250px] object-cover object-center mb-2 rounded-full border border-solid border-gray-300"
                loading="lazy" // Optional: Mimic priority with lazy loading
              />
            </div>

            {/* TITLE AND DESCRIPTION */}
            <h3 className="text-2xl font-medium">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default JoinOurTeam;
