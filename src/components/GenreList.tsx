import { HStack, Image, Spinner, Link, Heading } from "@chakra-ui/react";
import useGenres, { Genre } from "../hooks/useGenres";
import getCroppedImageUrl from "@/services/image-url";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ onSelectGenre, selectedGenre }: Props) => {
  const { data, isLoading, error } = useGenres();

  if (isLoading) return <Spinner />;

  if (error) return null;

  return (
    <>
      <Heading as="h2" size="xl" marginBottom={5}>
        Genres
      </Heading>
      <ul>
        {data.map((genre) => (
          <li key={genre.id}>
            <HStack paddingY={2}>
              <Image
                boxSize="32px"
                borderRadius={8}
                objectFit="cover"
                src={getCroppedImageUrl(genre.image_background)}
              />
              <Link
                href={`#${genre.id}`}
                fontSize="lg"
                fontWeight={selectedGenre?.id === genre.id ? "bold" : "normal"}
                color={selectedGenre?.id === genre.id ? "blue.400" : "inherit"}
                _hover={{ textDecoration: "underline" }}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectGenre(genre);
                }}
              >
                {genre.name}
              </Link>
            </HStack>
          </li>
        ))}
      </ul>
    </>
  );
};

export default GenreList;
