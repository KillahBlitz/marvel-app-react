import { Header, Button, Grid, Image } from "semantic-ui-react";
import './BestCharacters.scss';
import Container from "../Container";
import marvelImage from "../../img/marvel.png";

export default function BestCharacters() {
    return (
        <Container>
            <div className="best-characters">
                <Grid columns={2} divided="vertically">
                    <Grid.Column>
                        <Header as='h1'>Los mejores Personajes de Marvel</Header>
                        <Header as='h3'>Disfruta del mejor contenido.</Header>
                        <Button>Ver Todos los Personajes</Button>
                    </Grid.Column>
                    <Grid.Column className="image-conainer">
                        <Image src={marvelImage}  alt="Marvel APP"/>
                    </Grid.Column>
                </Grid>
            </div>
        </Container>

    );
};