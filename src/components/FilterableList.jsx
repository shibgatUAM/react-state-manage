import { useState } from 'react';
import { filterItems, food } from '../data/Food';
import List from './List';
import Searchbar from './Searchbar';

export default function FilterableList() {
  const [query, setQuery] = useState('');
  const results = filterItems(food, query);

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div className="space-y-8">
      <Searchbar query={query} onChange={handleChange} />
      <hr className="border-0 h-0.5 bg-teal-500" />
      <List items={results} />
    </div>
  );
}
