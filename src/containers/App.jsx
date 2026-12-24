import { Component } from 'react';
import CardList from '../components/CardList';
import SearchBox from '../components/SearchBox'
import Scroll from '../components/Scroll'
import './App.css';


class App extends Component {
	constructor(){
		super()
		this.state = {
			robots: [],
			searchfield: '',
			failed: false
		}
	}

	componentDidMount(){
		fetch('https://jsonplaceholder.typicode.com/users')
		.then(response=> {
			if (!response.ok) throw new Error(`The robot list answered ${response.status}`);
			return response.json();
		})
		.then(users => this.setState({robots: users}))
		.catch(() => this.setState({failed: true}));
		}


	onSearchChange= (event) => {
		this.setState({ searchfield: event.target.value })
	}

	render() {
		const {robots, searchfield, failed } = this.state;
		const filteredRobots = robots.filter(robot =>{
		return robot.name.toLowerCase().includes(searchfield.toLowerCase());
		})
   return !robots.length ?
			 <h1>{failed ? 'Could not load the robots' : 'Loading'}</h1> :
			 (
			<main className="tc">
				<h1 className="f1">RoboFriends</h1>
				<SearchBox searchChange={this.onSearchChange} />
				<Scroll>
				<CardList robots={filteredRobots}/>
			</Scroll>
			</main>
			);
}
}

export default App;
