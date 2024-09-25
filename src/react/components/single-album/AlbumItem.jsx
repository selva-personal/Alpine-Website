import Reveal from '../../components/common/ScrollAnimation';

const AlbumItem = ({ image }) => {
  return (
    <a href={image?.singleAlbumImage} className="break-inside-avoid mb-4 block">
      <Reveal from={50}>
        <div className="w-full h-full">
          {/* ALBUM IMAGE */}
          <img
            src={image?.singleAlbumImage}
            alt="single-album"
            width={500}
            height={500}
            loading="lazy" // This is equivalent to the `priority` prop in Next.js
            className="h-auto max-w-full rounded-lg bg-gray-50 max-h-[400px] object-cover"
          />
        </div>
      </Reveal>
    </a>
  );
};

export default AlbumItem;
