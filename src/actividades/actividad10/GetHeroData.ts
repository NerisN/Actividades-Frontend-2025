import {Hero, Owner, heroes} from "../actividad10/heroes.data.ts";

const getHeroeByOwner = (owner: string): Hero | undefined => {
  return heroes.find((heroe) => heroe.owner === owner);
};

export { getHeroeByOwner };