import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    // TODO: implement findByEmail(email: string): returns Promise<User | null>
    // TODO: implement create(userData: { name: string; email: string; password: string }): returns Promise<User>

    async findByEmail(email: string): Promise<User | null> {

        return this.usersRepository.findOneBy({ email });
    }

    async create(userData: { name: string; email: string; password: string }): Promise<User> {

        const user = this.usersRepository.create(userData);
        return this.usersRepository.save(user);

    }

}