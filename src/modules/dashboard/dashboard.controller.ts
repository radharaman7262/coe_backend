import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { CreateDashboardDto } from './dto/create-dashboard.dto';
import { UpdateDashboardDto } from './dto/update-dashboard.dto';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';

@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  async stats() {
    return this.dashboardService.dashboardStats();
    // return {
    //   center: '12',
    //   users: '21',
    //   activeStudents: '23',
    //   sessionConducted: '31',
    // };
  }

  @Get('compliance-tracker')
  async complianceTracker() {
    return this.dashboardService.getComplianceTracker();
    // return [
    //   {
    //     id: '1',
    //     center: `Mother's Grace Delhi`,
    //     numberOfStudentScreened: '12',
    //     numberOfStudentTotalAdded: '32',
    //   },
    //   {
    //     id: '2',
    //     center: `Mother's Grace Noida`,
    //     numberOfStudentScreened: '12',
    //     numberOfStudentTotalAdded: '32',
    //   },
    // ];
  }

  @Get('center-user-overview')
  async centerUserOverview() {
    return this.dashboardService.centerUserOverview();
  }

  @Get('recent-activity')
  async recentActivity() {
    return this.dashboardService.recentActivity();
    // return [
    //   {
    //     date: '12-01-2026',
    //     newUser: [
    //       {
    //         id: '1',
    //         name: 'Aman Sharma',
    //         specialization: [
    //           {
    //             id: '1',
    //             name: 'Clinical Pschyologist',
    //           },
    //         ],
    //         center: 'Mother Grace Delhi',
    //         time: '2026-01-03 10:54:37',
    //       },
    //     ],
    //     studentCaseAssigned: [
    //       {
    //         studentId: '1',
    //         studentName: 'Aarav Sharma',
    //         user: 'Dr. Kapoor',
    //         specialization: [
    //           {
    //             id: '1',
    //             name: 'Clinical Pschyologist',
    //           },
    //         ],
    //         center: 'Mother Grace Delhi',
    //         time: '2026-01-03 10:54:37',
    //       },
    //     ],
    //   },
    // ];
  }

  @Post('center-setup/status-change/:id/:status')
  async updateStatus(
    @Req() request: any,
    @Param('id') id: string,
    @Param('status') status: string,
  ) {
    const uid = Number(request?.user?.userId) || null;
    return this.dashboardService.updateStatus(id, +status, uid);
  }
}
