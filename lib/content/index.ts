import rawSite from '../../content/site.json';
import rawGoal from '../../content/goal.json';
import rawFaculty from '../../content/faculty.json';
import { parseFaculty, parseGoal, parseSite } from './schema';

export const site = parseSite(rawSite);
export const goal = parseGoal(rawGoal);
export const faculty = parseFaculty(rawFaculty, site.media.portraits);
