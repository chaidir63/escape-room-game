/** A bijection over 12 codes × 9 wall slots × 12 tide bands. */
export const CODE_TABLE=['1842','2751','3906','4628','5173','6380','7049','8215','9467','1538','2864','5702'];
export function deriveVariant(seed){const id=Number(seed)>>>0,n=((id+1295)%1296*661)%1296,codeIndex=n%12,clueSlot=Math.floor(n/12)%9,balanceBand=Math.floor(n/108);return {seed:id,codeIndex,code:CODE_TABLE[codeIndex],clueSlot,balanceBand,bandCenter:.30+balanceBand*.052,bandHalf:.025};}
