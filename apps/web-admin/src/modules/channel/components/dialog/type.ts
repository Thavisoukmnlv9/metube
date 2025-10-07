import type { IListChannelDto } from "@metube/dto";

export interface Props {
  readonly open: boolean;
}

export interface ICurrentRowProps extends Props {
  readonly currentRow: IListChannelDto;
}
