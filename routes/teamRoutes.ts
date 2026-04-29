import express from 'express';
import {
  addMember,
  createTeam,
  getAllTeams,
  getTeamById
} from '../controllers/teamController.ts';
import isAuthorized from '../middleware/Auth.ts';
import isAdmin from '../middleware/CheckRole.ts';
import { validateTeam } from '../middleware/validation.ts';
const router = express.Router();

//get all teams
router.get('/', isAuthorized, isAdmin, getAllTeams);

// get team by id
router.get('/:id', isAuthorized, getTeamById);

// create team
router.post('/', isAuthorized, isAdmin, validateTeam, createTeam);

// add member
router.patch('/:teamId/members', isAuthorized, isAdmin, addMember);

export default router;
