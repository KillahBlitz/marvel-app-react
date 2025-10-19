import { Card, Icon, Image, Dimmer, Loader, Button } from "semantic-ui-react";
import "./ListComics.scss";

export default function ListComics({listComics, renderComics, setRenderComics}) {
    const {loading, result} = listComics;

    if (loading || !result) {
        return (
            <Dimmer active inverted>
                <Loader inverted>Loading...</Loader>
            </Dimmer>
        )

    }

    const { results } = result.data;

    const loadMoreComics = () => {
        const newRenderCount = renderComics;
        setRenderComics(newRenderCount + 5);
    }

    return (
        <Card.Group itemsPerRow={5}>
            {results.map((res, index) => (
                <Card key={res.id} className="list-comics">
                    <Image src={`${res.images[0].path}.${res.images[0].extension}`} wrapped ui={false} />
                    <Card.Content>
                        <Card.Header>{res.title}</Card.Header>
                        <Card.Meta>
                            <span>{new Date(res.dates[0].date).toLocaleDateString()}</span>
                            <br/>
                            <span>Digital ID: {res.id}</span>
                        </Card.Meta>
                        <Card.Description>{res.description || "No description available"}</Card.Description>
                    </Card.Content>
                    <Card.Content extra>
                        <Button primary as="a" href={res.urls[0].url} target="_blank">
                            <Icon name="external alternate" /> Mas Informacion
                        </Button>
                    </Card.Content>
                </Card>
            ))}
            <div className="container-button">
                <Button color="red" onClick={() => loadMoreComics()}> <Icon name="plus"/> Cargar más cómics </Button>
            </div>
        </Card.Group>
    );
}