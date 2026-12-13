import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

/**
 * Add the `requireSameHolderKey` column to `presentation_config`.
 *
 * A presentation configuration that sets it refuses a response whose
 * credentials are not all bound to one holder key. Existing rows get
 * `false`: their responses are verified as before.
 */
export class AddRequireSameHolderKeyToPresentationConfig1789300000000
    implements MigrationInterface
{
    name = "AddRequireSameHolderKeyToPresentationConfig1789300000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable("presentation_config");
        if (!table) {
            console.log(
                "[Migration] presentation_config table not found — skipping.",
            );
            return;
        }

        if (!table.columns.some((c) => c.name === "requireSameHolderKey")) {
            await queryRunner.addColumn(
                "presentation_config",
                new TableColumn({
                    name: "requireSameHolderKey",
                    type: "boolean",
                    isNullable: false,
                    default: false,
                }),
            );
            console.log(
                "[Migration] Added requireSameHolderKey column to presentation_config.",
            );
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable("presentation_config");
        if (!table) return;

        if (table.columns.some((c) => c.name === "requireSameHolderKey")) {
            await queryRunner.dropColumn(
                "presentation_config",
                "requireSameHolderKey",
            );
        }
    }
}
