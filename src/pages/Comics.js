import { useState } from "react";
import {Grid, Header as Cabecera} from "semantic-ui-react";
import Container from "../components/Container";
import useFetch from "../hooks/useFetch";
import Header from "../components/Header";
import ListComics from "../components/ListComics";

export default function Comics() {
  const [renderComics, setRenderComics] = useState(10);
  const publicKey = "d7630d9f520ca90ae00bdc25e1619310";
  const hash = "4fbab335888a647fa8e4670b572793a9";
  const listComics = useFetch(`https://gateway.marvel.com:443/v1/public/comics?ts=1&apikey=${publicKey}&hash=${hash}&orderBy=focDate&limit=${renderComics}`);

  return (
    <div className="comics-page">
      <Header />
      <div id="slide-comics-image" />
      <Grid>
        <Grid.Column>
          <Container bg="light">
            <Cabecera as="h2">Los Mejores cómics de Marvel</Cabecera>
            <ListComics listComics={listComics} renderComics={renderComics} setRenderComics={setRenderComics}/>
          </Container>
        </Grid.Column>
      </Grid>
    </div>
  );
}