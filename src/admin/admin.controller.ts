import { Controller, Get, Delete, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UserService } from 'src/users/user.service';
import { Roles } from 'src/common/decorators/role.decorator';

@ApiTags('Admin')
@ApiBearerAuth()
@Roles('admin')
@Controller('admin')
export class AdminController {
  constructor(private usersService: UserService) {}

  @Get('users')
  @ApiOperation({ summary: 'List all users - admin only' })
  findAll() {
    return this.usersService.findAll();
  }

  @Delete('users/:id')
  @ApiOperation({ summary: 'Delete a user - admin only' })
  remove(@Param('id') id: string) {
    return this.usersService.delete(id);
  }
}
