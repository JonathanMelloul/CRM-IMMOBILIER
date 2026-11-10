import Workspace from '@/components/Workspace';
import {validProspectMonth} from '@/lib/prospect-months';
export default async function Page({params,searchParams}:{params:Promise<{locale:string;path?:string[]}>;searchParams:Promise<{prospect_id?:string|string[];month?:string|string[]}>}) {
 const [{path=[]},query]=await Promise.all([params,searchParams]);
 const initialProspectId=typeof query?.prospect_id==='string'&&query.prospect_id.length<=128?query.prospect_id||undefined:undefined;
 const initialMonth=validProspectMonth(query?.month)?query.month:undefined;
 return <Workspace path={path} initialProspectId={initialProspectId} initialMonth={initialMonth}/>;
}
