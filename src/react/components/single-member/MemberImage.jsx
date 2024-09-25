const MemberImage = ({ memberImage, memberName }) => {
  return (
    <div className="bg-gradient p-1 h-fit w-fit flex justify-center">
      {memberImage && (
        <img
          src={memberImage}
          alt={memberName}
          width={410} // Ensure width and height match your design
          height={500} // Ensure width and height match your design
          className="object-cover object-top sm:min-h-[450px] sm:max-w-[410px] max-h-[450px]"
          loading="lazy" // Optional: Use lazy loading for performance
        />
      )}
    </div>
  );
};

export default MemberImage;
