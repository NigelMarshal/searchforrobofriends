const SearchBox = ({ searchfield, searchChange}) => {
	return(
		<div className='pa2'>
		<input 
			className='pa3 b b--green bg-lightest-blue'
			type ='search' 
			size='24'
			aria-label='Search for robot homies'
			placeholder='Search for robot homies'
			onChange={searchChange}
		/>
		</div>
		);
}

export default SearchBox;