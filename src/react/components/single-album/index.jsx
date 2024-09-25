import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Use react-router for navigation

import { Breadcrumb } from '../../components/common/Breadcrumb';
import AlbumItem from './AlbumItem';
import { galleryData } from '../../data/galleryData';
import useLoader from '../../hooks/useLoader';
import Loader from '../../components/common/Loader';

const SingleAlbum = ({ albumId }) => {
  const loading = useLoader();
  const [album, setAlbum] = useState(null); // Initialize as null to handle not found
  const navigate = useNavigate(); // Use react-router's useNavigate for navigation

  useEffect(() => {
    const getAlbum = () => {
      const data = galleryData?.find(
        (item) => item?.galleryTitle?.toLowerCase() === albumId?.split('-')?.join(' ')
      );

      setAlbum(data);
    };

    getAlbum();
  }, [albumId]);

  useEffect(() => {
    if (album === null) {
      // Redirect to a 404 page or show an error message
      navigate('/404'); // Assuming you have a 404 route set up
    }
  }, [album, navigate]);

  if (loading) {
    return <Loader />;
  }

  if (!album) {
    return <div>Loading...</div>; // You could also return a specific not found message here
  }

  return (
    <div>
      <Breadcrumb title={albumId?.split('-')?.join(' ')} />

      <div className="py-20">
        <div className="container">
          <div className="space-y-8 max-w-4xl mx-auto text-center">
            {/* TITLE AND DESCRIPTION */}
            <h2 className="md:text-5xl text-3xl font-bold text-center">{album?.galleryTitle}</h2>
            <p className="md:text-lg">{album?.singleAlbumDescription}</p>
          </div>

          {/* ALBUMS */}
          <div className="md:columns-3 columns-2 gap-x-4 py-12">
            {album?.singleAlbumImages?.map((image, i) => (
              <AlbumItem image={image} key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleAlbum;
