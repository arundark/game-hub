import { HStack, Image, Spinner, Link } from "@chakra-ui/react";
import useGenres, { Genre } from "../hooks/useGenres";
import getCroppedImageUrl from "@/services/image-url";

interface Props {
  onSelectGenre: (genre: Genre) => void;
}

const GenreList = ({ onSelectGenre }: Props) => {
  const { data, isLoading, error } = useGenres();

  if (isLoading) return <Spinner />;

  if (error) return null;

  return (
    <ul>
      {data.map((genre) => (
        <li key={genre.id}>
          <HStack paddingY={2}>
            <Image
              boxSize="32px"
              borderRadius={8}
              src={getCroppedImageUrl(genre.image_background)}
            />
            <Link
              href={`#${genre.id}`}
              fontSize="lg"
              _hover={{ textDecoration: "underline" }}
              onClick={(e) => {
                onSelectGenre(genre);
              }}
            >
              {genre.name}
            </Link>
          </HStack>
        </li>
      ))}
    </ul>
  );
};

export default GenreList;
