APP_CONTAINER=app
TYPE ?= core
NAME ?= core
TABLE ?= core


up:
	docker-compose up -d --build

down:
	docker-compose down

restart:
	docker-compose restart

logs:
	docker-compose logs -f

shell:
	docker-compose exec $(APP_CONTAINER) sh

artisan:
	docker-compose exec $(APP_CONTAINER) php artisan

create-model:
	docker-compose exec $(APP_CONTAINER) php artisan make:model $(NAME)

create-migrate:
	docker-compose exec $(APP_CONTAINER) php artisan make:migration $(NAME) --create=$(TABLE)

migrate:
	docker-compose exec $(APP_CONTAINER) php artisan migrate

migrate-fresh:
	docker-compose exec $(APP_CONTAINER) php artisan migrate:fresh

create-seed-type:
	docker-compose exec $(APP_CONTAINER) php artisan make:seeder $(TYPE)

seed:
	docker-compose exec $(APP_CONTAINER) php artisan db:seed

config-clear:
	docker-compose exec $(APP_CONTAINER) php artisan config:clear

route-list:
	docker-compose exec $(APP_CONTAINER) php artisan route:list
