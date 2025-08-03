export interface IMemory {
  trelloId: string;
  trelloBoardId: string;
  trelloListId: string;
  trelloCardId: string;
  image: string;
  name: string;
}

export interface IPlace {
  trelloId: string;
  trelloBoardId: string;
  trelloListId: string;
  name: string;
  memories: IMemory[];
}

export interface ITrip {
  trelloBoardId: string;
  name: string;
  trelloId: string;
  places: IPlace[];
}
