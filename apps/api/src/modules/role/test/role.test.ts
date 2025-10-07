import { describe, expect, it, } from 'bun:test';
import { createRole, updateRole, deleteRole, getAllRoles, getOneRole } from '../service';
import { faker } from '@faker-js/faker';

let createdRoleId: string;

describe('Role Service', () => {
    it('should create a role', async () => {
        const randomName = faker.commerce.productName();
        const role = await createRole({
            name: randomName,
            permissions: ['read', 'write'],
            isDefault: false,
            isActive: true,
        });

        expect(role).toBeDefined();
        expect(role.name).toBe(randomName);
        createdRoleId = role.id;
    });

    it('should get one role', async () => {
        const role = await getOneRole(createdRoleId);
        expect(role).toBeDefined();
        expect(role.id).toBe(createdRoleId);
    });

    it('should update the role', async () => {
        const randomName = faker.commerce.productName();
        const updated = await updateRole(createdRoleId, {
            name: randomName,
        });

        expect(updated).toBeDefined();
        expect(updated.name).toBe(randomName);
    });

    it('should get all roles', async () => {
        const rolesList = await getAllRoles();
        expect(Array.isArray(rolesList)).toBe(true);
        expect(rolesList.length).toBeGreaterThan(0);
    });


});
