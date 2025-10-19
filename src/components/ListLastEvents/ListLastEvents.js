import { Card, Header} from 'semantic-ui-react';
import Container from '../Container';
import './ListLastEvents.scss';
import useFetch from '../../hooks/useFetch';
import LastEvents from '../LastEvents';



export default function ListLastEvents() {
    const publicKey = "d7630d9f520ca90ae00bdc25e1619310";
    const hash = "4fbab335888a647fa8e4670b572793a9";

    const LastEventsFetch = useFetch(`https://gateway.marvel.com:443/v1/public/events?ts=1&apikey=${publicKey}&hash=${hash}&orderBy=startDate&limit=5`);
    return(
        <div className='container-list-last-events'>
            <Header size='large'>Ultimos Eventos</Header>

            <Container bg="light">
                <Card.Group itemsPerRow={5}>
                    <LastEvents LastEventsFetch={LastEventsFetch}/>
                </Card.Group>
            </Container>
        </div>

    );
}