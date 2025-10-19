import { Grid, Header as Cabecera } from "semantic-ui-react";
import Container from "../components/Container";
import ListSeries from "../components/ListSeries";
import useFetch from "../hooks/useFetch";
import Header from "../components/Header";

export default function Series() {
    const publicKey = "d7630d9f520ca90ae00bdc25e1619310";
    const hash = "4fbab335888a647fa8e4670b572793a9";
    const listSeries = useFetch(`https://gateway.marvel.com:443/v1/public/series?ts=1&apikey=${publicKey}&hash=${hash}&orderBy=startYear&limit=20`);

  return (
    <div>
      <Header />
      <div className="series-page">
        <div id="slide-series-image" />
        <Grid>
          <Grid.Column>
            <Container bg="light">
              <Cabecera as="h2">Las últimas series de Marvel</Cabecera>
              <ListSeries listSeries={listSeries} />
            </Container>
          </Grid.Column>
        </Grid>
      </div>
    </div>
  );
}